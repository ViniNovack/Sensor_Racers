#include <WiFi.h>
#include <PubSubClient.h>
#include <Wire.h>
#include <LiquidCrystal_I2C.h>

// ============================================================================
// CONFIGURAÇÕES DE REDE & BROKER MQTT
// ============================================================================
const char* WIFI_SSID     = "NOTEBOOK_BETTIO 8459";
const char* WIFI_PASSWORD = "guibettio";
const char* MQTT_BROKER   = "192.168.137.1"; // IP do Notebook (Hotspot Windows)
const int   MQTT_PORT     = 1883;
const char* CLIENT_ID     = "ESP32_Ultrassom";

// Tópicos MQTT
const char* TOPIC_DISTANCIA = "sensores/ultrassom/distancia";
const char* TOPIC_STATUS    = "sensores/ultrassom/status";
const char* TOPIC_POS_SUB   = "jogo/corrida/posicao/ultrassom"; // Recebe do jogo

// ============================================================================
// PINAGEM DO HARDWARE (ESP32)
// ============================================================================
// Sensor Ultrassônico HC-SR04
const int PIN_TRIG = 5;
const int PIN_ECHO = 18;

// Display LCD 16x2 I2C
LiquidCrystal_I2C lcd(0x27, 16, 2);

WiFiClient espClient;
PubSubClient mqtt(espClient);

unsigned long lastPublish = 0;
const unsigned long PUBLISH_INTERVAL = 150; // ms (rápido para jogabilidade ágil)

// Dados recebidos do jogo
int rankingPos = 1;
int corridaMetros = 0;
float ultimaDist = 0;

// ============================================================================
// ATUALIZAÇÃO DO DISPLAY LCD 16x2
// Linha 0: Leitura do Sensor em tempo real
// Linha 1: Posição na Corrida (Feedback bidirecional)
// ============================================================================
void atualizarDisplay(float dist) {
  lcd.setCursor(0, 0);
  if (dist < 0) {
    lcd.print("Dist: Fora faixa");
  } else {
    char l0[17];
    snprintf(l0, sizeof(l0), "Dist: %4.1f cm  ", dist);
    lcd.print(l0);
  }

  lcd.setCursor(0, 1);
  char l1[17];
  snprintf(l1, sizeof(l1), "Pos:%do | %3dm   ", rankingPos, corridaMetros);
  lcd.print(l1);
}

// ============================================================================
// CALLBACK MQTT (RECEBE POSIÇÃO DO JOGO)
// ============================================================================
void mqttCallback(char* topic, byte* payload, unsigned int length) {
  char msg[64];
  if (length >= sizeof(msg)) length = sizeof(msg) - 1;
  memcpy(msg, payload, length);
  msg[length] = '\0';

  // Payload esperado: {"pos":1,"m":120,"leaderDist":150}
  char* posPtr = strstr(msg, "\"pos\":");
  if (posPtr) {
    rankingPos = atoi(posPtr + 6);
  }
  char* mPtr = strstr(msg, "\"m\":");
  if (mPtr) {
    corridaMetros = atoi(mPtr + 4);
  }
  atualizarDisplay(ultimaDist);
}

// ============================================================================
// LEITURA DO SENSOR HC-SR04
// ============================================================================
float lerDistanciaCM() {
  digitalWrite(PIN_TRIG, LOW);
  delayMicroseconds(2);
  digitalWrite(PIN_TRIG, HIGH);
  delayMicroseconds(10);
  digitalWrite(PIN_TRIG, LOW);

  long duracao = pulseIn(PIN_ECHO, HIGH, 25000); // timeout ~4m
  if (duracao == 0) return -1.0;
  return (duracao * 0.0343) / 2.0;
}

// ============================================================================
// CONEXÃO WIFI
// ============================================================================
void setupWiFi() {
  lcd.clear();
  lcd.setCursor(0, 0);
  lcd.print("Conectando WiFi");
  Serial.print("Conectando a ");
  Serial.println(WIFI_SSID);

  WiFi.mode(WIFI_STA);
  WiFi.begin(WIFI_SSID, WIFI_PASSWORD);

  int pontos = 0;
  while (WiFi.status() != WL_CONNECTED) {
    delay(400);
    Serial.print(".");
    lcd.setCursor(pontos % 16, 1);
    lcd.print(".");
    pontos++;
  }

  Serial.println("\nWiFi OK: " + WiFi.localIP().toString());
  lcd.clear();
  lcd.setCursor(0, 0);
  lcd.print("WiFi Conectado!");
  lcd.setCursor(0, 1);
  lcd.print(WiFi.localIP());
  delay(1200);
}

// ============================================================================
// RECONEXÃO MQTT
// ============================================================================
void reconnectMQTT() {
  while (!mqtt.connected()) {
    Serial.print("Conectando ao Broker MQTT...");
    lcd.clear();
    lcd.setCursor(0, 0);
    lcd.print("Broker MQTT...");
    lcd.setCursor(0, 1);
    lcd.print("Tentando...");

    if (mqtt.connect(CLIENT_ID)) {
      Serial.println(" Conectado!");
      mqtt.publish(TOPIC_STATUS, "online", true);
      mqtt.subscribe(TOPIC_POS_SUB);

      lcd.clear();
      lcd.setCursor(0, 0);
      lcd.print("MQTT Conectado!");
      delay(800);
    } else {
      Serial.print(" Erro rc=");
      Serial.println(mqtt.state());
      delay(2500);
    }
  }
}

void setup() {
  Serial.begin(115200);

  Wire.begin(21, 22);
  lcd.init();
  lcd.backlight();
  lcd.clear();
  lcd.setCursor(0, 0);
  lcd.print("Iniciando...");
  lcd.setCursor(0, 1);
  lcd.print("ESP32 Ultrassom");

  pinMode(PIN_TRIG, OUTPUT);
  pinMode(PIN_ECHO, INPUT);

  setupWiFi();
  mqtt.setServer(MQTT_BROKER, MQTT_PORT);
  mqtt.setCallback(mqttCallback);
}

void loop() {
  if (WiFi.status() != WL_CONNECTED) setupWiFi();
  if (!mqtt.connected()) reconnectMQTT();
  mqtt.loop();

  unsigned long now = millis();
  if (now - lastPublish >= PUBLISH_INTERVAL) {
    lastPublish = now;

    float dist = lerDistanciaCM();
    if (dist >= 2.0 && dist <= 60.0) {
      ultimaDist = dist;
      char payload[16];
      dtostrf(dist, 4, 1, payload);
      mqtt.publish(TOPIC_DISTANCIA, payload);
    }
    atualizarDisplay(ultimaDist);
  }
}
