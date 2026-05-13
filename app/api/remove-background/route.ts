import { NextRequest, NextResponse } from "next/server";
import axios from "axios";

export const maxDuration = 30;

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    const file = formData.get("image_file") as File | null;

    if (!file) {
      return NextResponse.json({ error: "No image file provided" }, { status: 400 });
    }

    // Validate file type
    const allowedTypes = ["image/jpeg", "image/png", "image/webp"];
    if (!allowedTypes.includes(file.type)) {
      return NextResponse.json(
        { error: "Invalid file type. Only JPG, PNG, and WEBP are supported." },
        { status: 400 }
      );
    }

    // Validate file size (max 12MB)
    const MAX_SIZE = 12 * 1024 * 1024;
    if (file.size > MAX_SIZE) {
      return NextResponse.json(
        { error: "File too large. Maximum size is 12MB." },
        { status: 400 }
      );
    }

    const apiKey = process.env.REMOVEBG_API_KEY;
    if (!apiKey) {
      return NextResponse.json({ error: "API key not configured" }, { status: 500 });
    }

    // Build form data for remove.bg API
    const removeBgForm = new FormData();
    removeBgForm.append("image_file", file);
    removeBgForm.append("size", "auto");

    const response = await axios.post("https://api.remove.bg/v1.0/removebg", removeBgForm, {
      headers: {
        "X-Api-Key": apiKey,
      },
      responseType: "arraybuffer",
      timeout: 25000,
    });

    // Return the processed image
    return new NextResponse(response.data, {
      status: 200,
      headers: {
        "Content-Type": "image/png",
        "Content-Disposition": "attachment; filename=removed-background.png",
      },
    });
  } catch (error: unknown) {
    console.error("Background removal error:", error);

    if (axios.isAxiosError(error)) {
      const status = error.response?.status;
      if (status === 402) {
        return NextResponse.json(
          { error: "API quota exceeded. Please try again later." },
          { status: 402 }
        );
      }
      if (status === 400) {
        return NextResponse.json(
          { error: "Invalid image. Please try a different file." },
          { status: 400 }
        );
      }
    }

    return NextResponse.json(
      { error: "Failed to process image. Please try again." },
      { status: 500 }
    );
  }
}
