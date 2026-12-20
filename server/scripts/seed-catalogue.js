const prisma = require("../utills/db");

const photo = (id) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=900&q=85`;

const products = [
  // Microcontrollers and development boards
  ["Arduino Uno R3","Arduino","55000","Microcontrollers & Development Boards","ATmega328P development board for learning electronics and building embedded projects.","photo-1553406830-ef2513450d76"],
  ["ESP32 Development Board","Espressif","38000","Microcontrollers & Development Boards","Wi-Fi and Bluetooth enabled development board for IoT and embedded projects.","photo-1518770660439-4636190af475"],
  ["Arduino Mega 2560 R3","Arduino","95000","Microcontrollers & Development Boards","High-I/O ATmega2560 development board for larger control projects.","photo-1518770660439-4636190af475"],
  ["Arduino Nano V3","Arduino","28000","Microcontrollers & Development Boards","Compact ATmega328P board for breadboard-friendly prototypes.","photo-1553406830-ef2513450d76"],
  ["Raspberry Pi Pico","Raspberry Pi","32000","Microcontrollers & Development Boards","RP2040 microcontroller board for compact embedded applications.","photo-1518770660439-4636190af475"],
  ["NodeMCU ESP8266","Espressif","30000","Microcontrollers & Development Boards","Wi-Fi development board for connected sensors and home automation.","photo-1518770660439-4636190af475"],
  ["STM32 Blue Pill Board","STMicroelectronics","35000","Microcontrollers & Development Boards","ARM Cortex-M3 development board for embedded control and learning.","photo-1518770660439-4636190af475"],

  // Sensors and modules
  ["DHT22 Temperature & Humidity Sensor","Aosong","22000","Sensors & Modules","Digital temperature and humidity sensor for monitoring and automation.","photo-1581092160562-40aa08e78837"],
  ["HC-SR04 Ultrasonic Sensor","Generic","9000","Sensors & Modules","Ultrasonic distance measurement module for robotics and level detection prototypes.","photo-1581091226825-a6a2a5aee158"],
  ["BMP280 Pressure Sensor","Bosch","18000","Sensors & Modules","Barometric pressure and temperature sensor module for embedded projects.","photo-1518770660439-4636190af475"],
  ["PIR Motion Sensor HC-SR501","Generic","12000","Sensors & Modules","Passive infrared motion detector for occupancy and security prototypes.","photo-1558008258-3256797b43f3"],
  ["MQ-2 Gas & Smoke Sensor","Generic","14000","Sensors & Modules","Combustible gas and smoke sensing module for demonstration and prototyping.","photo-1581092160607-ee22621dd758"],
  ["Soil Moisture Sensor","Generic","8000","Sensors & Modules","Soil moisture probe module for irrigation and plant-monitoring projects.","photo-1581092160562-40aa08e78837"],
  ["IR Obstacle Avoidance Sensor","Generic","7000","Sensors & Modules","Infrared obstacle detection module for small robotics projects.","photo-1518770660439-4636190af475"],
  ["16x2 LCD Display Module","Generic","18000","Sensors & Modules","Character LCD module for displaying readings and simple device interfaces.","photo-1518770660439-4636190af475"],

  // Electronic components
  ["SIM800L GSM Module","SIMCom","35000","Electronic Components","Compact GSM/GPRS module for SMS, calls and cellular IoT experiments.","photo-1518770660439-4636190af475"],
  ["HC-05 Bluetooth Module","Generic","22000","Electronic Components","Bluetooth serial communication module for wireless microcontroller projects.","photo-1518770660439-4636190af475"],
  ["8-Channel 5V Relay Module","Generic","25000","Electronic Components","Eight-channel relay board for switching low-voltage prototype loads.","photo-1518770660439-4636190af475"],
  ["L298N Motor Driver Module","STMicroelectronics","18000","Electronic Components","Dual H-bridge motor driver board for small DC motors and robotics.","photo-1518770660439-4636190af475"],
  ["LM2596 Buck Converter","Texas Instruments","12000","Electronic Components","Adjustable DC-DC step-down converter module for regulated prototype power.","photo-1518770660439-4636190af475"],
  ["NE555 Timer IC Pack","Texas Instruments","10000","Electronic Components","Pack of 5 timer ICs for oscillator, pulse and timing circuits.","photo-1518770660439-4636190af475"],
  ["Assorted Resistor Kit","Generic","18000","Electronic Components","Assorted through-hole resistors for electronics prototyping and repair.","photo-1518770660439-4636190af475"],
  ["Ceramic Capacitor Kit","Generic","20000","Electronic Components","Assorted ceramic capacitors for filtering, timing and circuit experiments.","photo-1518770660439-4636190af475"],
  ["830-Point Solderless Breadboard","Generic","10000","Electronic Components","Reusable 830-point solderless breadboard for temporary circuit assembly.","photo-1553406830-ef2513450d76"],
  ["Jumper Wire Set  M-M / M-F / F-F","Generic","15000","Electronic Components","Flexible jumper wire assortment for breadboard and development-board connections.","photo-1553406830-ef2513450d76"],
  ["1-Channel 5V Relay Module","Generic","9000","Electronic Components","Single-channel relay module for simple microcontroller switching projects.","photo-1518770660439-4636190af475"],

  // Power supplies and batteries
  ["18650 Single Battery Holder","Generic","6000","Power & Batteries","Single-cell 18650 battery holder with wire leads for prototype power.","photo-1609592806596-b43bada2f2c3"],
  ["18650 Rechargeable Li-ion Cell","Generic","18000","Power & Batteries","Rechargeable cylindrical lithium-ion cell. Confirm specifications and protection requirements before use.","photo-1609592806596-b43bada2f2c3"],
  ["5V 2A USB Power Adapter","Generic","18000","Power & Batteries","5V USB power adapter for compatible development boards and small electronics.","photo-1583863788434-e58a36330cf0"],
  ["12V 2A DC Power Adapter","Generic","25000","Power & Batteries","12V DC regulated adapter for compatible modules and small equipment.","photo-1583863788434-e58a36330cf0"],
  ["MB102 Breadboard Power Supply","Generic","12000","Power & Batteries","Selectable 3.3V and 5V breadboard power module for prototyping.","photo-1518770660439-4636190af475"],
  ["TP4056 Li-ion Charging Module","Generic","7000","Power & Batteries","Single-cell lithium-ion charging module for suitable protected battery projects.","photo-1518770660439-4636190af475"],

  // Cables and connectors
  ["USB Type-C Data Cable","Generic","12000","Cables & Connectors","USB Type-C cable for compatible development boards and data connections.","photo-cable-placeholder"],
  ["USB A to Micro-USB Cable","Generic","8000","Cables & Connectors","Micro-USB cable for compatible boards and electronic devices.","photo-cable-placeholder"],
  ["Dupont Connector Housing Kit","Generic","15000","Cables & Connectors","Assorted Dupont housings and crimp terminals for custom jumper leads.","photo-1518770660439-4636190af475"],
  ["DC Barrel Jack Connector Set","Generic","10000","Cables & Connectors","Male and female DC barrel connectors for low-voltage power wiring.","photo-1518770660439-4636190af475"],
  ["Screw Terminal Block Assortment","Generic","12000","Cables & Connectors","Assorted screw terminal blocks for secure low-voltage wiring connections.","photo-1518770660439-4636190af475"],

  // Robotics and automation
  ["SG90 Micro Servo Motor","TowerPro","18000","Robotics & Automation","Compact 9g servo motor for small robotics and actuator demonstrations.","photo-1581092160562-40aa08e78837"],
  ["28BYJ-48 Stepper Motor with Driver","Generic","22000","Robotics & Automation","Small geared stepper motor and driver board for positioning prototypes.","photo-1581092160562-40aa08e78837"],
  ["TT DC Gear Motor Pair","Generic","25000","Robotics & Automation","Pair of geared DC motors for small robot car chassis projects.","photo-1581092160562-40aa08e78837"],
  ["Robot Car Chassis Kit","Generic","65000","Robotics & Automation","Two-wheel robot chassis kit for beginner robotics and obstacle-avoidance builds.","photo-1581092160562-40aa08e78837"],
  ["Mini Submersible Water Pump 5V","Generic","22000","Robotics & Automation","Small 5V pump for low-voltage water circulation demonstrations.","photo-1581092160562-40aa08e78837"],

  // Networking and communication
  ["USB to TTL Serial Converter","Generic","18000","Networking & Communication","USB serial adapter for debugging and programming compatible embedded boards.","photo-1518770660439-4636190af475"],
  ["RJ45 Cat6 Ethernet Cable 3m","Generic","15000","Networking & Communication","Three-metre Cat6 patch cable for Ethernet network connections.","photo-1558618666-fcd25c85cd64"],
  ["USB Wi-Fi Adapter","Generic","35000","Networking & Communication","Compact USB wireless network adapter for compatible computers.","photo-1519389950473-47ba0277781c"],
  ["ESP-01 Wi-Fi Module","Espressif","18000","Networking & Communication","Compact ESP8266 Wi-Fi module for embedded connectivity experiments.","photo-1518770660439-4636190af475"],

  // Tools and accessories
  ["Digital Multimeter","Generic","45000","Tools & Accessories","Handheld digital multimeter for basic electrical and electronics measurements.","photo-1581092160562-40aa08e78837"],
  ["60W Temperature-Controlled Soldering Iron","Generic","55000","Tools & Accessories","Temperature-controlled soldering iron for electronics assembly and repair.","photo-1581092160607-ee22621dd758"],
  ["Electronics Precision Screwdriver Set","Generic","28000","Tools & Accessories","Precision screwdriver assortment for small electronics maintenance.","photo-1581092160562-40aa08e78837"],
  ["Helping Hands PCB Holder","Generic","35000","Tools & Accessories","Adjustable helping-hands stand for holding circuit boards during soldering.","photo-1581092160607-ee22621dd758"],
  ["Anti-Static Tweezers Set","Generic","18000","Tools & Accessories","Fine-tip anti-static tweezers for handling small electronic components.","photo-1581092160607-ee22621dd758"]
];

async function main() {
  const merchant = await prisma.merchant.findFirst({ where: { name: "TECH STORE Sample Catalogue" } })
    || await prisma.merchant.create({ data: {
      name: "TECH STORE Sample Catalogue",
      description: "Demonstration catalogue. Product prices and availability require confirmation.",
      status: "ACTIVE"
    } });

  const categoryIds = new Map();
  for (const name of [...new Set(products.map((p) => p[3]))]) {
    const category = await prisma.category.upsert({
      where: { name },
      update: {},
      create: { name }
    });
    categoryIds.set(name, category.id);
  }

  let created = 0;
  let updated = 0;
  for (const [title, manufacturer, rawPrice, categoryName, details, imageId] of products) {
    const slug = title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
    const mainImage = imageId === "photo-cable-placeholder"
      ? "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=900&q=85"
      : photo(imageId);
    const data = {
      title,
      slug,
      mainImage,
      price: Number(rawPrice),
      rating: 0,
      description: `${details} SAMPLE LISTING: price is indicative and availability is unconfirmed. Contact TECH STORE to confirm before ordering.`,
      manufacturer,
      inStock: 0,
      categoryId: categoryIds.get(categoryName),
      merchantId: merchant.id
    };
    const existing = await prisma.product.findUnique({ where: { slug } });
    await prisma.product.upsert({
      where: { slug },
      update: data,
      create: data
    });
    if (existing) updated += 1;
    else created += 1;
  }

  console.log(`Sample catalogue complete. Created: ${created}; updated: ${updated}; total entries: ${products.length}; categories: ${categoryIds.size}.`);
}

main()
  .catch((error) => {
    console.error("Sample catalogue seed failed:", error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
