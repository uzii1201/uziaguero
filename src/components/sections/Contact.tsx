import { Mail, Code2, Link2, FileDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PROFILE } from "@/data/profile";

export function Contact() {
  return (
    <div className="mx-auto flex w-full max-w-md flex-col items-center gap-4 px-4 text-center">
      <p className="font-mono text-sm text-primary">contact --list</p>
      <p className="text-sm text-muted">
        Escríbeme o encuéntrame en estos lugares.
      </p>
      <div className="mt-2 flex w-full flex-col gap-2">
        <Button
          variant="outline"
          className="justify-start gap-2"
          render={<a href={`mailto:${PROFILE.email}`} />}
        >
          <Mail className="size-4" />
          {PROFILE.email}
        </Button>
        <Button
          variant="outline"
          className="justify-start gap-2"
          render={<a href={PROFILE.githubUrl} target="_blank" rel="noopener noreferrer" />}
        >
          <Code2 className="size-4" />
          GitHub
        </Button>
        <Button
          variant="outline"
          className="justify-start gap-2"
          render={<a href={PROFILE.linkedinUrl} target="_blank" rel="noopener noreferrer" />}
        >
          <Link2 className="size-4" />
          LinkedIn
        </Button>
        <Button
          className="justify-start gap-2"
          render={<a href={PROFILE.resumeUrl} download />}
        >
          <FileDown className="size-4" />
          Descargar CV
        </Button>
      </div>
    </div>
  );
}
