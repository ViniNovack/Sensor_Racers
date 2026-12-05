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
const char* CLIENT_ID     = "ESP32_FimDeCurso";

// Tópicos MQTT
const char* TOPIC_ESTADO   = "sensores/fimdecurso/estado";
const char* TOPIC_CLIQUES  = "sensores/fimdecurso/cliques";
const char* TOPIC_STATUS   = "sensores/fimdecurso/status";
const char* TOPIC_POS_SUB  = "jogo/corrida/posicao/fimdecurso"; // Recebe do jogo

// ============================================================================
// PINAGEM DO HARDWARE (ESP32)
// ============================================================================
const int PIN_SWITCH = 4; // GPIO 4 (COM no GND, NO no GPIO 4)

// Display LCD 16x2 I2C
LiquidCrystal_I2C lcd(0x27, 16, 2);

WiFiClient espClient;
PubSubClient mqtt(espClient);

int lastState = HIGH;
unsigned long lastDebounceTime = 0;
const unsigned long DEBOUNCE_DELAY = 40; // ms
unsigned long clickCount = 0;

int rankingPos = 1;
int corridaMetros = 0;

// ============================================================================
// ATUALIZAÇÃO DO DISPLAY LCD 16x2
// Linha 0: Estado da Chave e Cliques
// Linha 1: Posição na Corrida (Feedback bidirecional)
// ============================================================================
void atualizarDisplay(bool pressionado) {
  lcd.setCursor(0, 0);
  char l0[17];
  if (pressionado) {
    snprintf(l0, sizeof(l0), "BOTAO: PRESSION.");
  } else {
    snprintf(l0, sizeof(l0), "BOTAO: LIVRE #%-3lu", clickCount);
  }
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
  atualizarDisplay(digitalRead(PIN_SWITCH) == LOW);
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
  lcd.print("ESP32 Botao/Fim");

  pinMode(PIN_SWITCH, INPUT_PULLUP);

  setupWiFi();
  mqtt.setServer(MQTT_BROKER, MQTT_PORT);
  mqtt.setCallback(mqttCallback);

  lastState = digitalRead(PIN_SWITCH);
  atualizarDisplay(lastState == LOW);
}

void loop() {
  if (WiFi.status() != WL_CONNECTED) setupWiFi();
  if (!mqtt.connected()) reconnectMQTT();
  mqtt.loop();

  int reading = digitalRead(PIN_SWITCH);

  if (reading != lastState) {
    if ((millis() - lastDebounceTime) > DEBOUNCE_DELAY) {
      lastDebounceTime = millis();
      lastState = reading;

      bool pressionado = (reading == LOW);

      if (pressionado) {
        clickCount++;
        mqtt.publish(TOPIC_ESTADO, "PRESSIONADO");
        char countStr[12];
        ultoa(clickCount, countStr, 10);
        mqtt.publish(TOPIC_CLIQUES, countStr);
      } else {
        mqtt.publish(TOPIC_ESTADO, "LIVRE");
      }

      atualizarDisplay(pressionado);
    }
  }
}
