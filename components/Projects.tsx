import SectionTitle from "./SectionTitle";
import Project from "./Project";
import ProjectPreview from "./ProjectPreview";
export default function Projects() {
  return (
    <section
      id="projects"
      className="md:px-15 md:py-8 px-8 py-6 xl:px-40 xl:py-9 lg:px-30 lg:py-7 border-b border-border-sand transition-all"
    >
      <SectionTitle text={"SELECTED WORK"} />
      <div className="lg:px-6 flex flex-col gap-3 md:gap-5 lg:gap-6">
        <div className="flex flex-col lg:flex-row  lg:mt-5 lg:gap-6">
          <Project
            title={"BINGESTUDY"}
            slogan={"Study Together. Study Smarter."}
            description={
              "A real-time study platform that helps students collaborate, share resources, and grow together in focused study rooms."
            }
            demo={"https://bingestudy.vercel.app"}
            techs={["Next.js", "Tailwind", "Supabase", "shadcn/ui", "AI"]}
            repository={"https://github.com/aswinsankartk/bingestudy"}
          />
          <ProjectPreview
            src="/bingestudy-desktop-preview.png"
            alt="BingeStudy website desktop view, with its study collaboration hero and feature overview."
            address="bingestudy.vercel.app"
          />
        </div>
        <div className="flex flex-col lg:flex-row lg:gap-6">
          <Project
            title={"UNDER LIMIT"}
            slogan={"Fits the form on the first try."}
            description={
              "A browser-based tool that resizes and compresses photos and signatures to an exact pixel size and file-size range for exam and job application forms, with everything processed on your device."
            }
            demo={"https://under-limit.vercel.app"}
            techs={["Next.js", "TypeScript", "Tailwind", "Canvas API"]}
            repository={"https://github.com/aswinsankartk/under-limit"}
          />
          <ProjectPreview
            src="/under-limit-desktop-preview.png"
            alt="Under Limit desktop workspace with image upload, target dimensions, and file size controls."
            address="under-limit.vercel.app"
          />
        </div>
        <div className="flex flex-col lg:flex-row lg:gap-6">
          <Project
            title={"SALDO"}
            slogan={"Split Expenses. Not friendships."}
            description={
              "A simple expense splitting app that helps friends track, split, and settle group expenses effortlessly with real-time balances."
            }
            techs={["Node.js", "Express", "MongoDB", "JWT", "..."]}
            repository={"https://github.com/aswinsankartk/saldo"}
          />
          <ProjectPreview
            src="/saldo-repository-desktop-preview.png"
            alt="Saldo GitHub repository page with its README describing the backend API."
            address="github.com/aswinsankartk/saldo"
          />
        </div>
      </div>
    </section>
  );
}
