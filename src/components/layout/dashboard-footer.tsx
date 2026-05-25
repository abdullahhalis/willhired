export default function DashboardFooter() {
  return (
    <footer className="border-t border-border py-8">
      <div className="mx-auto flex max-w-7xl items-center px-6 text-sm text-muted-foreground ">
        <div>© {new Date().getFullYear()} WillHired. All rights reserved.</div>
      </div>
    </footer>
  );
}
