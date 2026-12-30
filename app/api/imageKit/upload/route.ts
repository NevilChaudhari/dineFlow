import ImageKit from "@imagekit/nodejs";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
    try {

        const imagekit = new ImageKit({
            privateKey: process.env.IMAGEKIT_PRIVATE_KEY!,
        });

        const MAX_SIZE = 5 * 1024 * 1024;

        const ALLOWED_TYPES = [
            "image/jpeg",
            "image/png",
            "image/webp",
            "image/gif",
        ];

        const formData = await req.formData();
        const file = formData.get("file");

        if (!(file instanceof File)) {
            return NextResponse.json(
                { error: "No file provided" },
                { status: 400 }
            );
        }

        if (!ALLOWED_TYPES.includes(file.type)) {
            return NextResponse.json(
                { error: "Unsupported image format" },
                { status: 400 }
            );
        }

        if (file.size > MAX_SIZE) {
            return NextResponse.json(
                { error: "Image must be smaller than 5 MB" },
                { status: 400 }
            );
        }

        const buffer = Buffer.from(await file.arrayBuffer());

        const result = await imagekit.files.upload({
            file: buffer.toString("base64"),
            fileName: file.name,
            folder: `/user-uploads/test123`,
            useUniqueFileName: true,
        });

        return NextResponse.json({
            success: true,
            image: {
                id: result.fileId,
                url: result.url,
                name: result.name,
            },
        });

    } catch (error) {
        console.error("Image upload error:", error);

        return NextResponse.json(
            { error: "Image upload failed" },
            { status: 500 }
        );
    }
}