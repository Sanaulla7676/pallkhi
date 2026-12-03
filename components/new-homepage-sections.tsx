"use client"

import Image from "next/image"
import { assetPath } from "@/lib/asset-path"
import Link from "next/link"
import { motion } from "framer-motion"
import {
  ArrowUpRight,
  BookOpen,
  CalendarDays,
  Camera,
  CheckCircle2,
  Clock3,
  GraduationCap,
  MessageCircle,
  Phone,
  Quote,
  Sparkles,
  Video,
} from "lucide-react"

const phoneNumber = "916362253633"
const instagramUrl = "https://www.instagram.com/royal_academy_07/"
const whatsapp = (message: string) =>
  "https://wa.me/" + phoneNumber + "?text=" + encodeURIComponent(message)

function SectionHeading({
  eyebrow,
  title,
  description,
  light = false,
}: {
  eyebrow: string
  title: string
  description?: string
  light?: boolean
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.65 }}
      className="max-w-3xl mb-12 lg:mb-16"
    >
      <span className={"block text-[10px] sm:text-xs tracking-[0.32em] uppercase mb-5 " + (light ? "text-background/60" : "text-primary")}>
        {eyebrow}
      </span>
      <h2 className={"font-serif text-3xl sm:text-4xl lg:text-5xl leading-[1.12] text-balance " + (light ? "text-background" : "text-foreground")}>
        {title}
      </h2>
      {description ? (
        <p className={"mt-5 max-w-2xl text-sm sm:text-base leading-relaxed tracking-wide " + (light ? "text-background/70" : "text-muted-foreground")}>
          {description}
        </p>
      ) : null}
    </motion.div>
  )
}

/* 6. Trust & Credibility Strip */
export function TrustCredibilityStrip() {
  const items = [
    { title: "Salon Services", detail: "Beauty and grooming enquiries" },
    { title: "Academy Training", detail: "Professional learning options" },
    { title: "Online Master Class", detail: "Learn saree pre-pleating remotely" },
    { title: "Direct Enquiries", detail: "Speak with Royal Beauty" },
  ]

  return (
    <section className="border-y border-border bg-secondary/40 px-6 lg:px-8">
      <div className="mx-auto grid max-w-7xl grid-cols-2 lg:grid-cols-4">
        {items.map((item, index) => (
          <motion.div
            key={item.title}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: index * 0.08 }}
            className={"py-7 lg:py-9 px-3 sm:px-6 " + (index % 2 === 1 ? "lg:border-l border-border" : "") + (index > 1 ? " border-t lg:border-t-0 border-border" : "")}
          >
            <p className="font-serif text-base sm:text-lg lg:text-xl text-foreground">{item.title}</p>
            <p className="mt-2 text-[10px] sm:text-xs leading-relaxed tracking-wide text-muted-foreground">{item.detail}</p>
          </motion.div>
        ))}
      </div>
    </section>
  )
}

/* 7. Customer Problems -> Royal Solutions */
export function CustomerProblemsSolutions() {
  const pairs = [
    {
      need: "Not sure which salon service is right for you?",
      solution: "Browse the salon service categories and message Royal Beauty to discuss your requirement before booking.",
    },
    {
      need: "Want to build professional beauty skills?",
      solution: "Enquire about the Professional Beautician Course, its current syllabus, batch timings and training format.",
    },
    {
      need: "Want to learn saree pre-pleating from home?",
      solution: "Explore the ₹499 online Saree Pre-Pleating Master Class with recorded lessons and learning materials.",
    },
    {
      need: "Need clarity about course arrangements?",
      solution: "Ask the academy directly about duration, accommodation terms, certification and the next available batch.",
    },
  ]

  return (
    <section className="px-6 lg:px-8 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="A clearer beauty journey"
          title="Your goals, met with the right guidance."
          description="Whether you are booking a beauty service or exploring a course, start with a clear conversation about what you need."
        />
        <div className="grid lg:grid-cols-2 border border-border">
          <div className="bg-foreground text-background p-7 sm:p-10 lg:p-12">
            <span className="text-[10px] tracking-[0.25em] uppercase text-background/50">What you may be looking for</span>
            <div className="mt-8 space-y-7">
              {pairs.map((pair, index) => (
                <div key={pair.need} className="flex gap-4">
                  <span className="font-serif text-2xl text-primary/80">0{index + 1}</span>
                  <p className="text-base sm:text-lg leading-relaxed text-background/90">{pair.need}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="p-7 sm:p-10 lg:p-12">
            <span className="text-[10px] tracking-[0.25em] uppercase text-primary">How Royal Beauty can help</span>
            <div className="mt-8 space-y-7">
              {pairs.map((pair) => (
                <div key={pair.solution} className="flex gap-4">
                  <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-primary" strokeWidth={1.5} />
                  <p className="text-sm sm:text-base leading-relaxed text-muted-foreground">{pair.solution}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* 8. Royal Beauty Academy - Course Introduction */
export function AcademyCourseIntroduction() {
  return (
    <section id="academy" className="scroll-mt-24 bg-secondary/45 px-6 lg:px-8 py-20 lg:py-32">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Royal Beauty Academy"
          title="Two ways to grow your beauty skills."
          description="Choose the online saree pre-pleating master class or enquire about the professional beautician course. They are separate programmes with different formats and inclusions."
        />
        <div className="grid lg:grid-cols-2 gap-6 lg:gap-8">
          <motion.article
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex flex-col border border-border bg-background p-7 sm:p-9 lg:p-11"
          >
            <div className="flex items-start justify-between gap-4">
              <span className="text-[10px] tracking-[0.25em] uppercase text-primary">Online programme</span>
              <Video className="h-5 w-5 text-primary" strokeWidth={1.4} />
            </div>
            <h3 className="mt-8 font-serif text-2xl sm:text-3xl">Saree Pre-Pleating Master Class</h3>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              An online beginner-to-advanced class for learners interested in saree styling, pre-pleating and developing a saree service skill.
            </p>
            <div className="mt-8 flex items-end gap-2">
              <span className="font-serif text-4xl sm:text-5xl text-foreground">₹499</span>
              <span className="pb-1 text-xs tracking-wide text-muted-foreground">advertised course fee</span>
            </div>
            <ul className="mt-8 space-y-3 text-sm text-muted-foreground">
              {[
                "Full HD recorded video lessons",
                "Bonus draping video",
                "Certificate after successful completion",
                "Syllabus, learning material, notes and tips",
                "Business knowledge and exclusive learning links",
              ].map((item) => (
                <li key={item} className="flex gap-3">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" strokeWidth={1.5} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <a
              href={whatsapp("Hello Royal Beauty Academy, I would like details about the ₹499 online Saree Pre-Pleating Master Class.")}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-10 inline-flex items-center justify-between border-b border-foreground py-4 text-xs tracking-[0.18em] uppercase text-foreground transition-colors hover:text-primary"
            >
              Enquire about online class <ArrowUpRight className="h-4 w-4" />
            </a>
          </motion.article>

          <motion.article
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.12 }}
            className="flex flex-col bg-foreground p-7 sm:p-9 lg:p-11 text-background"
          >
            <div className="flex items-start justify-between gap-4">
              <span className="text-[10px] tracking-[0.25em] uppercase text-background/55">Professional programme</span>
              <GraduationCap className="h-5 w-5 text-primary" strokeWidth={1.4} />
            </div>
            <h3 className="mt-8 font-serif text-2xl sm:text-3xl">Professional Beautician Course</h3>
            <p className="mt-4 text-sm leading-relaxed text-background/65">
              An academy-based professional course for learners who want to explore beauty training. Request the current syllabus and practical-training details before enrolment.
            </p>
            <div className="mt-8 flex items-end gap-2">
              <span className="font-serif text-4xl sm:text-5xl text-background">₹29,999</span>
              <span className="pb-1 text-xs tracking-wide text-background/55">advertised course fee</span>
            </div>
            <ul className="mt-8 space-y-3 text-sm text-background/70">
              {[
                "Morning, afternoon and evening batch options",
                "PG accommodation available",
                "Complimentary saree draping course included",
                "Course duration and detailed syllabus to be confirmed",
                "Ask whether accommodation costs are separate",
              ].map((item) => (
                <li key={item} className="flex gap-3">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" strokeWidth={1.5} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <a
              href={whatsapp("Hello Royal Beauty Academy, I would like details about the ₹29,999 Professional Beautician Course, including syllabus, duration, batches and PG accommodation.")}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-10 inline-flex items-center justify-between border-b border-background/40 py-4 text-xs tracking-[0.18em] uppercase text-background transition-colors hover:text-primary"
            >
              Enquire about professional course <ArrowUpRight className="h-4 w-4" />
            </a>
          </motion.article>
        </div>
      </div>
    </section>
  )
}

/* 9. Beautician Course Roadmap */
export function BeauticianCourseRoadmap() {
  const checkpoints = [
    { title: "Confirm the duration", detail: "Ask for the exact course length, daily timings and the next batch start date." },
    { title: "Review the syllabus", detail: "Request the written list of beauty subjects, techniques and services covered." },
    { title: "Understand practical training", detail: "Confirm demonstrations, supervised practice, models, tools and learning materials." },
    { title: "Clarify completion details", detail: "Ask about assessment, certification, course support and any additional charges." },
  ]

  return (
    <section className="px-6 lg:px-8 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Professional Beautician Course"
          title="A clear roadmap before you enrol."
          description="The earlier outline mentioned a 30-day roadmap, but the latest course information does not confirm a 30-day duration. We are not presenting an unverified schedule as an official course timetable."
        />
        <div className="mb-9 inline-flex items-center gap-2 border border-primary/40 px-4 py-2 text-[10px] tracking-[0.18em] uppercase text-primary">
          <Clock3 className="h-4 w-4" /> Course duration to be confirmed
        </div>
        <div className="mb-9 overflow-hidden border border-border bg-secondary">
          <Image
            src={assetPath("/royal-beauty-training.png")}
            alt="Professional beautician trainer guiding students during practical academy training"
            width={1672}
            height={941}
            sizes="(max-width: 1024px) 100vw, 1280px"
            className="block h-auto w-full"
          />
        </div>        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-px bg-border border border-border">
          {checkpoints.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              className="bg-background p-6 sm:p-7 lg:p-8 min-h-[220px]"
            >
              <span className="font-serif text-3xl text-primary/80">0{index + 1}</span>
              <h3 className="mt-7 font-serif text-xl">{item.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{item.detail}</p>
            </motion.div>
          ))}
        </div>
        <p className="mt-6 max-w-3xl text-xs leading-relaxed text-muted-foreground">
          These are enrolment checkpoints, not a published syllabus or a claim about the course duration.
        </p>
      </div>
    </section>
  )
}

/* 10. Complimentary Session & Course Benefits */
export function ComplimentaryCourseBenefits() {
  return (
    <section className="bg-foreground px-6 lg:px-8 py-20 lg:py-28 text-background">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Included learning benefits"
          title="More learning, clearly explained."
          description="The complimentary offer differs between the two programmes. Review the details below before choosing a course."
          light
        />
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
          <div>
            <div className="flex items-center gap-3 text-primary">
              <Sparkles className="h-5 w-5" strokeWidth={1.4} />
              <span className="text-[10px] tracking-[0.25em] uppercase">Professional Beautician Course</span>
            </div>
            <h3 className="mt-6 font-serif text-2xl sm:text-3xl">Complimentary saree draping course</h3>
            <p className="mt-4 text-sm leading-relaxed text-background/65">
              The professional beautician course is advertised with a free saree draping course included. Ask the academy for its syllabus, format and schedule.
            </p>
            <div className="mt-7 border-t border-background/20 pt-5 text-sm text-background/75">
              <p>Also advertised: morning, afternoon and evening batch options, with PG accommodation available.</p>
              <p className="mt-3 text-xs text-background/50">PG inclusion in the ₹29,999 fee is not specified.</p>
            </div>
          </div>
          <div className="lg:border-l lg:border-background/20 lg:pl-12">
            <div className="flex items-center gap-3 text-primary">
              <BookOpen className="h-5 w-5" strokeWidth={1.4} />
              <span className="text-[10px] tracking-[0.25em] uppercase">Online Saree Pre-Pleating Master Class</span>
            </div>
            <h3 className="mt-6 font-serif text-2xl sm:text-3xl">Recorded lessons and learning resources</h3>
            <div className="mt-6 grid sm:grid-cols-2 gap-4">
              {[
                "Full HD recorded lessons",
                "Bonus draping video",
                "Certificate after successful completion",
                "Syllabus, notes and learning material",
                "Tips, tricks and exclusive links",
                "Business knowledge",
              ].map((item) => (
                <div key={item} className="flex gap-3 border-t border-background/20 pt-4">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" strokeWidth={1.5} />
                  <span className="text-sm leading-relaxed text-background/75">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* 11. Sunday Workshops */
export function SundayWorkshops() {
  return (
    <section id="workshops" className="scroll-mt-24 px-6 lg:px-8 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="grid lg:grid-cols-[1fr_0.85fr] gap-10 lg:gap-20 items-center border-y border-border py-10 lg:py-14"
        >
          <div>
            <span className="text-[10px] tracking-[0.3em] uppercase text-primary">Workshop enquiries</span>
            <h2 className="mt-5 font-serif text-3xl sm:text-4xl lg:text-5xl leading-tight">Sunday workshops at Royal Beauty</h2>
            <p className="mt-5 max-w-xl text-sm sm:text-base leading-relaxed text-muted-foreground">
              Interested in a focused learning session? Contact the academy to check whether a Sunday workshop is currently scheduled and what topics are available.
            </p>
          </div>
          <div className="bg-secondary/50 border border-border p-7 sm:p-9">
            <div className="flex items-center gap-3 text-primary">
              <CalendarDays className="h-5 w-5" strokeWidth={1.4} />
              <span className="text-[10px] tracking-[0.22em] uppercase">Dates shared by enquiry</span>
            </div>
            <p className="mt-5 font-serif text-2xl">Check the next available session.</p>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              Upcoming workshop dates, subjects and fees have not been confirmed in the current course details.
            </p>
            <a
              href={whatsapp("Hello Royal Beauty Academy, are any Sunday workshops currently scheduled? Please share the topics, dates and fees.")}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-7 inline-flex items-center gap-3 text-xs tracking-[0.18em] uppercase border-b border-foreground pb-2 hover:text-primary hover:border-primary transition-colors"
            >
              Ask about workshops <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

/* 12. Wrapping / Saree Draping Training */
export function SareeDrapingTraining() {
  const topics = [
    "Hanger folding",
    "Box folding",
    "Semi folding",
    "Single pleat folding",
    "Bubble pleats",
    "Folding with and without measurements",
    "Tips, tricks and drape customisation",
  ]

  return (
    <section className="bg-secondary/45 px-6 lg:px-8 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl grid lg:grid-cols-[0.9fr_1.1fr] gap-12 lg:gap-20 items-start">
        <div>
          <SectionHeading
            eyebrow="Saree styling skills"
            title="The art of pre-pleating and draping."
            description="The ₹499 online master class focuses on saree pre-pleating techniques. The professional beautician course is separately advertised with a complimentary saree draping course."
          />
          <div className="border-l-2 border-primary pl-5">
            <p className="font-serif text-2xl">Online master class</p>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">Beginner to advanced · ₹499 · Recorded video lessons</p>
            <a
              href={whatsapp("Hello Royal Beauty Academy, please send me the syllabus and enrolment details for the ₹499 Saree Pre-Pleating Master Class.")}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 text-xs tracking-[0.17em] uppercase border-b border-foreground pb-2 hover:text-primary hover:border-primary"
            >
              Request course details <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>
        <div className="border border-border bg-background p-7 sm:p-9 lg:p-11">
          <div className="flex items-center justify-between gap-4">
            <span className="text-[10px] tracking-[0.25em] uppercase text-primary">Advertised master class topics</span>
            <Sparkles className="h-5 w-5 text-primary" strokeWidth={1.4} />
          </div>
          <div className="mt-8 grid sm:grid-cols-2 gap-x-8">
            {topics.map((topic, index) => (
              <div key={topic} className="flex gap-4 border-t border-border py-4">
                <span className="text-xs text-primary tabular-nums">0{index + 1}</span>
                <span className="text-sm leading-relaxed text-foreground/80">{topic}</span>
              </div>
            ))}
          </div>
          <p className="mt-5 text-xs leading-relaxed text-muted-foreground">
            This topic list belongs to the online ₹499 master class. The detailed syllabus for the complimentary draping course has not been separately provided.
          </p>
        </div>
      </div>
    </section>
  )
}

/* 13. Proof of Work - Salon Transformations & Student Work */
export function ProofOfWorkGallery() {
  return (
    <section id="gallery" className="scroll-mt-24 px-6 lg:px-8 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Proof of work"
          title="Salon transformations & student work."
          description="A portfolio should show real work, not borrowed pictures pretending to be client results. This gallery is ready for Royal Beauty's approved salon and student photographs."
        />
        <div className="grid md:grid-cols-2 gap-6">
          <div className="relative min-h-[250px] sm:min-h-[320px] overflow-hidden bg-foreground text-background p-8 sm:p-10 flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <span className="text-[10px] tracking-[0.24em] uppercase text-background/55">Salon portfolio</span>
              <Camera className="h-5 w-5 text-primary" strokeWidth={1.4} />
            </div>
            <div>
              <h3 className="font-serif text-3xl sm:text-4xl">Transformations</h3>
              <p className="mt-3 max-w-sm text-sm leading-relaxed text-background/65">
                Add original before-and-after salon photographs with the service name and client permission.
              </p>
            </div>
            <span className="mt-8 inline-flex w-fit border border-background/30 px-3 py-2 text-[9px] tracking-[0.2em] uppercase text-background/60">Real salon photos pending</span>
          </div>
          <div className="relative min-h-[250px] sm:min-h-[320px] overflow-hidden border border-border bg-secondary/50 p-8 sm:p-10 flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <span className="text-[10px] tracking-[0.24em] uppercase text-primary">Academy portfolio</span>
              <GraduationCap className="h-5 w-5 text-primary" strokeWidth={1.4} />
            </div>
            <div>
              <h3 className="font-serif text-3xl sm:text-4xl">Student work</h3>
              <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted-foreground">
                Add genuine practice work and learning milestones shared by students with their approval.
              </p>
            </div>
            <span className="mt-8 inline-flex w-fit border border-border px-3 py-2 text-[9px] tracking-[0.2em] uppercase text-muted-foreground">Approved student photos pending</span>
          </div>
        </div>
      </div>
    </section>
  )
}

/* 14. Customer & Student Testimonials */
export function CustomerStudentTestimonials() {
  return (
    <section className="bg-secondary/45 px-6 lg:px-8 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Customer and student voices"
          title="Experiences deserve to be heard."
          description="Only genuine feedback, shared with permission, belongs here. No sample reviews or invented customer quotes are displayed."
        />
        <div className="grid md:grid-cols-2 gap-6">
          <div className="border border-border bg-background p-7 sm:p-9">
            <Quote className="h-6 w-6 text-primary" strokeWidth={1.3} />
            <h3 className="mt-7 font-serif text-2xl">Salon customers</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              Verified feedback about salon appointments and services will be featured here after customer approval.
            </p>
            <a
              href={whatsapp("Hello Royal Beauty, I would like to enquire about your salon services and appointments.")}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-7 inline-flex items-center gap-2 text-[10px] tracking-[0.18em] uppercase border-b border-foreground pb-2 hover:text-primary hover:border-primary"
            >
              Ask about salon services <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
          <div className="border border-border bg-background p-7 sm:p-9">
            <Quote className="h-6 w-6 text-primary" strokeWidth={1.3} />
            <h3 className="mt-7 font-serif text-2xl">Academy students</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              Student reflections and course experiences will be added only when authentic, attributable and approved for publication.
            </p>
            <a
              href={whatsapp("Hello Royal Beauty Academy, I would like to speak with the team about the available courses.")}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-7 inline-flex items-center gap-2 text-[10px] tracking-[0.18em] uppercase border-b border-foreground pb-2 hover:text-primary hover:border-primary"
            >
              Enquire about courses <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

/* 15. Frequently Asked Questions */
export function RoyalBeautyFaq() {
  const faqs = [
    {
      question: "What is the fee for the online Saree Pre-Pleating Master Class?",
      answer: "The advertised fee is ₹499. It is an online beginner-to-advanced programme with full HD recorded lessons and learning resources.",
    },
    {
      question: "What is included in the ₹499 online class?",
      answer: "The advertised benefits include recorded video lessons, a bonus draping video, syllabus and learning materials, notes, tips and tricks, business knowledge, exclusive links and a certificate after successful completion.",
    },
    {
      question: "What is the fee for the Professional Beautician Course?",
      answer: "The advertised course fee is ₹29,999. Contact the academy to confirm the current admission availability and any additional costs.",
    },
    {
      question: "How long is the Professional Beautician Course?",
      answer: "The latest course information provided does not specify the duration. Ask the academy for the exact course length and batch calendar before enrolling.",
    },
    {
      question: "What are the available batch timings?",
      answer: "Morning, afternoon and evening batch options are advertised. Confirm the current available slot with the academy.",
    },
    {
      question: "Is PG accommodation available?",
      answer: "PG accommodation is advertised as available. The information does not confirm whether accommodation is included in the ₹29,999 fee, so ask the academy about rent, deposit and other expenses.",
    },
    {
      question: "Does the Professional Beautician Course include a certificate?",
      answer: "A certificate is explicitly advertised for the online ₹499 master class after successful completion. Certification details for the Professional Beautician Course have not been specified and should be confirmed directly.",
    },
    {
      question: "Are Sunday workshops scheduled?",
      answer: "Sunday workshops were part of an earlier outline, but current dates and availability have not been confirmed. Contact the academy for the latest schedule.",
    },
    {
      question: "Where is the academy located?",
      answer: "A verified current academy address has not been provided in the course information. Please request the exact address before planning a visit.",
    },
  ]

  return (
    <section className="px-6 lg:px-8 py-20 lg:py-28">
      <div className="mx-auto max-w-5xl">
        <SectionHeading
          eyebrow="Helpful information"
          title="Frequently asked questions."
          description="The details below reflect the information currently advertised. Anything not specified is marked for confirmation rather than guessed."
        />
        <div className="border-t border-border">
          {faqs.map((faq, index) => (
            <details key={faq.question} className="group border-b border-border">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 text-left">
                <span className="flex gap-4 sm:gap-6">
                  <span className="pt-1 text-xs text-primary tabular-nums">0{index + 1}</span>
                  <span className="font-serif text-lg sm:text-xl">{faq.question}</span>
                </span>
                <span className="text-xl text-primary transition-transform duration-300 group-open:rotate-45">+</span>
              </summary>
              <p className="max-w-3xl pb-6 pl-9 sm:pl-12 text-sm leading-relaxed text-muted-foreground">{faq.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}

/* 16. Final Conversion - Book Appointment / Join Academy */
export function FinalConversionSection() {
  return (
    <section id="contact" className="scroll-mt-24 bg-foreground px-6 lg:px-8 py-20 lg:py-28 text-background">
      <div className="mx-auto max-w-7xl">
        <div className="grid lg:grid-cols-[1fr_0.85fr] gap-12 lg:gap-20 items-center">
          <div>
            <span className="text-[10px] tracking-[0.3em] uppercase text-primary">Begin your next step</span>
            <h2 className="mt-6 max-w-2xl font-serif text-4xl sm:text-5xl lg:text-6xl leading-[1.1]">
              Your beauty journey starts with a conversation.
            </h2>
            <p className="mt-6 max-w-xl text-sm sm:text-base leading-relaxed text-background/65">
              Contact Royal Beauty for salon appointments, academy admissions, course details or workshop availability.
            </p>
            <div className="mt-8 flex flex-wrap gap-5 text-xs tracking-wide text-background/70">
              <a href="tel:+916362253633" className="inline-flex items-center gap-2 hover:text-primary">
                <Phone className="h-4 w-4" /> 63622 53633
              </a>
              <a href={instagramUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 hover:text-primary">
                <ArrowUpRight className="h-4 w-4" /> @royal_academy_07
              </a>
            </div>
          </div>
          <div className="grid gap-4">
            <a
              href={whatsapp("Hello Royal Beauty, I would like to book a salon appointment. Please share available timings and service details.")}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between gap-6 bg-background px-6 sm:px-8 py-7 text-foreground transition-colors hover:bg-secondary"
            >
              <span>
                <span className="block text-[10px] tracking-[0.2em] uppercase text-primary">Salon services</span>
                <span className="mt-2 block font-serif text-2xl">Book an appointment</span>
              </span>
              <ArrowUpRight className="h-6 w-6 shrink-0 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
            </a>
            <a
              href={whatsapp("Hello Royal Beauty Academy, I would like to enquire about course admissions, fees, syllabus and upcoming batches.")}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between gap-6 border border-background/40 px-6 sm:px-8 py-7 text-background transition-colors hover:border-primary hover:text-primary"
            >
              <span>
                <span className="block text-[10px] tracking-[0.2em] uppercase text-background/55">Academy admissions</span>
                <span className="mt-2 block font-serif text-2xl">Join the academy</span>
              </span>
              <ArrowUpRight className="h-6 w-6 shrink-0 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
            </a>
          </div>
        </div>
        <div className="mt-16 border-t border-background/20 pt-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <span className="text-[10px] tracking-[0.22em] uppercase text-background/50">Royal Beauty Salon & Academy</span>
          <a
            href={whatsapp("Hello Royal Beauty, I have a general enquiry.")}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-xs tracking-[0.16em] uppercase text-background/75 hover:text-primary"
          >
            <MessageCircle className="h-4 w-4" /> WhatsApp the team
          </a>
        </div>
      </div>
    </section>
  )
}
