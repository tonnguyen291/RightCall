import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  console.log("Seeding database...");

  // 1. Create fleets
  const mainFleet = await prisma.fleet.create({
    data: {
      name: "Apex Logistics",
    },
  });

  const secondaryFleet = await prisma.fleet.create({
    data: {
      name: "Summit Transport",
    },
  });

  console.log(`Created Fleets: ${mainFleet.id}, ${secondaryFleet.id}`);

  // 2. Create users (Dispatchers, Safety Managers)
  await prisma.user.create({
    data: {
      email: "dispatcher@rightcall.com",
      name: "Alice Dispatch",
      role: "DISPATCHER",
      fleetId: mainFleet.id,
    },
  });

  await prisma.user.create({
    data: {
      email: "safety@rightcall.com",
      name: "Bob Safety",
      role: "SAFETY_MANAGER",
      fleetId: mainFleet.id,
    },
  });
  
  console.log("Created Users");

  // 3. Create Drivers and Vehicles
  const driversToCreate = 20;
  const tiers = ["SAFE", "MONITOR", "ALERT", "CRITICAL"];
  const reasonsList = [
    "High speed variance",
    "Continuous driving > 4h",
    "Harsh braking detected",
    "Tailgating flagged by camera",
    "Fatigue proxy high",
    "Following distance violation",
    "Mobile phone distraction",
  ];

  for (let i = 1; i <= driversToCreate; i++) {
    const driver = await prisma.driver.create({
      data: {
        name: `Driver ${i}`,
        phone: `+1555000${i.toString().padStart(4, "0")}`,
        fleetId: i % 2 === 0 ? mainFleet.id : secondaryFleet.id,
      },
    });

    const vehicle = await prisma.vehicle.create({
      data: {
        truckId: `TRK-${i + 100}`,
        make: i % 2 === 0 ? "Peterbilt" : "Freightliner",
        year: 2020 + (i % 5),
        fleetId: driver.fleetId,
        driverId: driver.id,
      },
    });

    // Generate Risk Assessment
    const tierRaw = tiers[Math.floor(Math.random() * tiers.length)];
    // Bias towards SAFE
    const tier = Math.random() < 0.6 ? "SAFE" : tierRaw;
    
    let score = Math.floor(Math.random() * 40); // Base score
    if (tier === "MONITOR") score += 20;
    if (tier === "ALERT") score += 40;
    if (tier === "CRITICAL") score += 60;

    await prisma.riskAssessment.create({
      data: {
        driverId: driver.id,
        score: Math.min(100, score),
        confidence: Math.floor(Math.random() * 20) + 80,
        tier: tier,
        reasons: JSON.stringify([
          reasonsList[Math.floor(Math.random() * reasonsList.length)],
          reasonsList[Math.floor(Math.random() * reasonsList.length)]
        ]),
      },
    });

    // Generate Alerts for non-safe drivers
    if (tier !== "SAFE") {
      await prisma.alert.create({
        data: {
          driverId: driver.id,
          tier: tier,
          score: score,
          triggerReason: reasonsList[Math.floor(Math.random() * reasonsList.length)],
          status: "UNRESOLVED",
        },
      });
    }

    // Generate score
    await prisma.driverScore.create({
      data: {
        driverId: driver.id,
        safety: 80 + Math.random() * 20,
        reliability: 85 + Math.random() * 15,
        coachability: 70 + Math.random() * 30,
        efficiency: 80 + Math.random() * 15,
        composite: 85 + Math.floor(Math.random() * 10),
      },
    });
  }

  console.log("Created Drivers, Vehicles, Risk Assessments, Alerts, and Scores");

  // Create some active loads
  await prisma.load.create({
    data: {
      pickupLocation: "Chicago, IL",
      deliveryLocation: "Columbus, OH",
      pickupTime: new Date(Date.now() + 24 * 60 * 60 * 1000), // Tomorrow
      deliveryDeadline: new Date(Date.now() + 48 * 60 * 60 * 1000),
      revenue: 1200.0,
      urgency: "HIGH",
    },
  });

  await prisma.load.create({
    data: {
      pickupLocation: "Dallas, TX",
      deliveryLocation: "Atlanta, GA",
      pickupTime: new Date(Date.now() + 12 * 60 * 60 * 1000), 
      deliveryDeadline: new Date(Date.now() + 36 * 60 * 60 * 1000),
      revenue: 2500.0,
      urgency: "NORMAL",
    },
  });
  
  console.log("Created Loads");

  console.log("Seeding finished.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
