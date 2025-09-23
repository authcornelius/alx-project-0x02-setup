import Button from "@/components/common/Button";
import Header from "@/components/layout/Header";

export default function AboutPage() {
  return (
    <div>
      <Header />
      
      <div className="flex gap-4 p-6">
        <Button size="small" shape="rounded-sm">
          Small
        </Button>
        <Button size="medium" shape="rounded-md">
          Medium
        </Button>
        <Button size="large" shape="rounded-full">
          Large
        </Button>
      </div>
    </div>
  );
}
