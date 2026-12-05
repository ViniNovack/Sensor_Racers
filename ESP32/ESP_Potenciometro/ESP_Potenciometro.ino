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
const char* CLIENT_ID     = "ESP32_Potenciometro";

// Tópicos MQTT
const char* TOPIC_VALOR       = "sensores/potenciometro/valor";
const char* TOPIC_PORCENTAGEM = "sensores/potenciometro/porcentagem";
const char* TOPIC_STATUS      = "sensores/potenciometro/status";
const char* TOPIC_POS_SUB     = "jogo/corrida/posicao/potenciometro"; // Recebe do jogo

// ============================================================================
// PINAGEM DO HARDWARE (ESP32)
// ============================================================================
const int PIN_POT = 34; // GPIO 34 (ADC1 canal 6)

// Display LCD 16x2 I2C
LiquidCrystal_I2C lcd(0x27, 16, 2);

WiFiClient espClient;
PubSubClient mqtt(espClient);

unsigned long lastPublish = 0;
const unsigned long PUBLISH_INTERVAL = 100; // ms (rápido e responsivo)

int rankingPos = 1;
int corridaMetros = 0;
float ultimaPct = 0;

// ============================================================================
// ATUALIZAÇÃO DO DISPLAY LCD 16x2
// Linha 0: Leitura do Potenciômetro (% e graus aprox)
// Linha 1: Posição na Corrida (Feedback bidirecional)
// ============================================================================
void atualizarDisplay(float pct) {
  lcd.setCursor(0, 0);
  char l0[17];
  snprintf(l0, sizeof(l0), "Giro: %3.0f%%  %3.0fo", pct, (pct / 100.0) * 180.0);
  lcd.print(l0);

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

  char* posPtr = strstr(msg, "\"pos\":");
  if (posPtr) {
    rankingPos = atoi(posPtr + 6);
  }
  char* mPtr = strstr(msg, "\"m\":");
  if (mPtr) {
    corridaMetros = atoi(mPtr + 4);
  }
  atualizarDisplay(ultimaPct);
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
  lcd.print("ESP32 Potenciom.");

  analogReadResolution(12);
  pinMode(PIN_POT, INPUT);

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

    int raw = 0;
    for (int i = 0; i < 4; i++) {
      raw += analogRead(PIN_POT);
      delay(1);
    }
    raw /= 4;

    float pct = (raw / 4095.0) * 100.0;
    ultimaPct = pct;

    char pPct[10];
    char pRaw[10];
    dtostrf(pct, 3, 1, pPct);
    itoa(raw, pRaw, 10);

    mqtt.publish(TOPIC_PORCENTAGEM, pPct);
    mqtt.publish(TOPIC_VALOR, pRaw);

    atualizarDisplay(ultimaPct);
  }
}
