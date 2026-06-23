export default function Footer() {
  return (
    <footer className="border-t border-border px-6 py-12">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 text-center md:flex-row md:text-left">
        <div>
          <p className="text-sm font-semibold tracking-[0.15em] text-foreground">
            REVŌ
          </p>
          <p className="mt-1 text-xs text-muted">
            Laptop diagnosis and system recovery for students in Qingdao.
          </p>
        </div>

        <div className="flex flex-col items-center gap-2 text-xs text-muted md:items-end">
          <div className="flex gap-4">
            <a
              href="https://wa.me/8617762036814"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-foreground"
            >
              WhatsApp
            </a>
            <span className="text-muted/40">/</span>
            <a
              href="https://instagram.com/ismail.chekrounii"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-foreground"
            >
              Instagram
            </a>
            <span className="text-muted/40">/</span>
            <span>WeChat: IsmailChekrouni</span>
          </div>
          <p className="text-xs">
            &copy; {new Date().getFullYear()} REVŌ. All rights reserved.
          </p>
          <p className="text-xs">
            Your data is never shared. We diagnose, you decide.
          </p>
        </div>
      </div>
    </footer>
  );
}
