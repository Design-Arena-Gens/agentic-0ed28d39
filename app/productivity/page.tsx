import Card from "@/components/Card";
import Button from "@/components/Button";

export default function ProductivityPage() {
  return (
    <div className="space-y-6">
      <Card title="?????????" subtitle="???? ???? ?????">
        <div className="space-y-2">
          <label className="flex items-center gap-2">
            <input type="checkbox" className="h-4 w-4" />
            <span>????? ?????</span>
          </label>
          <label className="flex items-center gap-2">
            <input type="checkbox" className="h-4 w-4" />
            <span>?????? ???????</span>
          </label>
          <div className="mt-3">
            <Button>????? ????</Button>
          </div>
        </div>
      </Card>
    </div>
  );
}

