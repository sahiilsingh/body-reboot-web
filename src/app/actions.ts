"use server";

import { z } from "zod";
import { trialBookings } from "@/server/db/schema";
// Assuming a db instance would be exported from db/index.ts
// import { db } from "@/server/db";

const bookingSchema = z.object({
  name: z.string().min(2).max(120),
  email: z.string().email(),
  phone: z.string().min(5).max(20),
  preferredTime: z.enum(["Morning", "Afternoon", "Evening", "Flexible"]),
  goal: z.string().max(500).optional(),
});

export async function submitTrialBooking(formData: FormData) {
  try {
    const data = {
      name: formData.get("name") as string,
      email: formData.get("email") as string,
      phone: formData.get("phone") as string,
      preferredTime: formData.get("preferredTime") as "Morning" | "Afternoon" | "Evening" | "Flexible",
      goal: formData.get("goal") as string,
    };

    const validatedData = bookingSchema.parse(data);

    // In a real app with DB connection:
    // await db.insert(trialBookings).values(validatedData);
    
    // For now we simulate success
    await new Promise((resolve) => setTimeout(resolve, 1000));

    return { success: true, message: "Your trial request is in. The team can use these details to follow up with you." };
  } catch (error) {
    if (error instanceof z.ZodError) {
      return { success: false, error: "Please check your inputs and try again." };
    }
    return { success: false, error: "Something went wrong. Please try again or call us." };
  }
}
