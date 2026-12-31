import Button, { buttonClasses } from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import Link from "next/link";

type FeatureCard = {
  title: string;
  content: string;
}
const features: FeatureCard[] = [
  {
    title:"Visual board",
    content:"Drag each application from saved to offer."
  },
  {
    title:"Never miss a follow-up",
    content:"See overdue follow-ups and upcoming interviews."
  },
  {
    title:"Know your numbers",
    content:"Track response rate and weekly activity."
  }
]
export default function Home() {
  return (
    <div className=" min-h-screen flex flex-col p-6 mx-4 bg-zinc-50 font-sans dark:bg-gray-900">
      <div className="flex justify-between">
        <h1 className="text-indigo-600 text-2xl font-bold">Job Track</h1>
        <Link href="/login" className={buttonClasses("secondary")}>Sign in</Link>
      </div>

      <h1 className="text-[4rem] font-bold mt-20">Every Job Application in one place</h1>
      <p className="text-gray-600 font-bold">Track roles, interviews, notes and follow-ups without a messy spreadsheet.</p>
      <div className="flex gap-6 my-6">
        <Button>Try demo</Button>
        <Link href="/register" className={buttonClasses("secondary")}>Create Account</Link>
      </div>
      <div className="flex flex-wrap gap-4">
        {
          features.map(feature=>(
            <Card key={feature.title}>
              <h3 className="font-bold text-lg mb-2">{feature.title}</h3>
              <p className="text-gray-500 text-base">{feature.content}</p>
            </Card>
          ))
        }
      </div>
    </div>
  );
}
