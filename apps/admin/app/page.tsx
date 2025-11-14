import Link from "next/link";
import { Card } from "@gappy/ui";

export default function Home() {
  return (
    <div className="min-h-screen p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold mb-8">Gappy Admin - Internal Tools</h1>

        <div className="grid gap-4">
          <Link href="/email-helper">
            <Card className="p-6 hover:bg-accent transition-colors cursor-pointer">
              <h2 className="text-xl font-semibold mb-2">Email Helper</h2>
              <p className="text-muted-foreground">
                Generate high-quality email drafts for partner outreach in Japanese and English
              </p>
            </Card>
          </Link>
        </div>
      </div>
    </div>
  );
}
