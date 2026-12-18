#include <WiFi.h>
#include <HTTPClient.h>
#include "DHT.h"

// Wi-Fi credentials
const char* ssid = "YOUR_WIFI_SSID";
const char* password = "YOUR_WIFI_PASSWORD";

// Flask server address
const char* serverURL = "http://YOUR_SERVER_IP:5000/api/sensor-data";

// Sensor pins
#define DHTPIN 4
#define DHTTYPE DHT11
#define SOUND_PIN 34
#define PIR_PIN 26
#define LDR_PIN 27

DHT dht(DHTPIN, DHTTYPE);

void setup() {
  Serial.begin(115200);

  pinMode(PIR_PIN, INPUT);
  pinMode(LDR_PIN, INPUT);

  dht.begin();

  Serial.println("Connecting to Wi-Fi...");
  WiFi.begin(ssid, password);

  while (WiFi.status() != WL_CONNECTED) {
    delay(500);
    Serial.print(".");
  }

  Serial.println("\nWi-Fi connected!");
  Serial.print("ESP32 IP: ");
  Serial.println(WiFi.localIP());
}

void loop() {
  if (WiFi.status() == WL_CONNECTED) {
    float temperature = dht.readTemperature();
    float humidity = dht.readHumidity();

    int soundLevel = analogRead(SOUND_PIN);
    int motion = digitalRead(PIR_PIN);
    int light = digitalRead(LDR_PIN);

    if (isnan(temperature) || isnan(humidity)) {
      Serial.println("DHT11 reading failed!");
      delay(3000);
      return;
    }

    String jsonData = "{";
    jsonData += "\"temperature\":" + String(temperature, 1) + ",";
    jsonData += "\"humidity\":" + String(humidity, 1) + ",";
    jsonData += "\"light_intensity\":" + String(light) + ",";
    jsonData += "\"occupancy\":" + String(motion) + ",";
    jsonData += "\"noise_level\":" + String(soundLevel) + ",";
    jsonData += "\"energy_consumption\":0";
    jsonData += "}";

    HTTPClient http;
    http.begin(serverURL);
    http.addHeader("Content-Type", "application/json");

    int responseCode = http.POST(jsonData);

    Serial.println("\nSensor readings:");
    Serial.println(jsonData);
    Serial.print("HTTP Response: ");
    Serial.println(responseCode);

    if (responseCode > 0) {
      Serial.println(http.getString());
    }

    http.end();
  } else {
    Serial.println("Wi-Fi disconnected. Reconnecting...");
    WiFi.reconnect();
  }

  delay(5000);
}