"use client"

import { useEffect, useState, useRef } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@portfolio/ui/card"
import { Badge } from "@portfolio/ui/badge"
import { Rocket } from "lucide-react"
import { alsoUsed, skillCategories, skillSpan, skillYears, stackByYear, type Skill } from "@/lib/skills-data"

const YEAR_COUNT = skillYears.last - skillYears.first + 1

/** A bar placed on a shared year axis, so its position says when and its length says how long. */
const SkillBar = ({ skill, delay }: { skill: Skill; delay: number }) => {
  const [isDrawn, setIsDrawn] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setIsDrawn(true), delay)
    return () => clearTimeout(timer)
  }, [delay])

  const start = ((skill.from - skillYears.first) / YEAR_COUNT) * 100
  const width = ((skill.to - skill.from + 1) / YEAR_COUNT) * 100

  return (
    <div className="group">
      <div className="flex items-center justify-between gap-3 mb-2">
        <span className="font-medium text-sm">{skill.name}</span>
        <span className="shrink-0 text-xs text-muted-foreground group-hover:text-primary transition-colors">
          {skillSpan(skill)}
        </span>
      </div>
      <div className="h-2 bg-secondary rounded-full overflow-hidden" aria-hidden="true">
        <div
          className="h-full bg-linear-to-r from-primary to-spectrum-3 rounded-full transition-all duration-1000 ease-out"
          style={{ marginLeft: `${start}%`, width: isDrawn ? `${width}%` : "0%" }}
        />
      </div>
    </div>
  )
}

export function SkillsSection() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section id="skills" className="py-20 md:py-32 bg-secondary/30" ref={sectionRef}>
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Section header */}
          <div className={`text-center mb-16 transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
            <Badge variant="outline" className="mb-4 px-4 py-1">
              <span className="text-primary">My Expertise</span>
            </Badge>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mt-2">
              Skills & <span className="text-gradient">Technologies</span>
            </h2>
            <p className="text-muted-foreground mt-4 max-w-2xl mx-auto text-lg">
              The years are the ones I committed code with each, taken from my GitHub history
            </p>
          </div>

          {/* Skills grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
            {skillCategories.map((category, categoryIndex) => (
              <Card 
                key={category.title}
                className={`group transition-all duration-500 hover:shadow-xl hover:-translate-y-1 ${category.borderColor} ${
                  isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
                }`}
                style={{ transitionDelay: `${categoryIndex * 100}ms` }}
              >
                <CardHeader className="pb-4">
                  <div className="flex items-center gap-3">
                    <div className={`p-3 rounded-xl ${category.bgColor} group-hover:scale-110 transition-transform`}>
                      <category.icon className="h-6 w-6" />
                    </div>
                    <CardTitle className="text-xl">{category.title}</CardTitle>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  {category.skills.map((skill, skillIndex) => (
                    <SkillBar
                      key={skill.name}
                      skill={skill}
                      delay={isVisible ? (categoryIndex * 100) + (skillIndex * 150) + 300 : 0}
                    />
                  ))}
                </CardContent>
              </Card>
            ))}
          </div>

          {/* What the work was built on, by year */}
          <div className={`mb-16 transition-all duration-700 delay-300 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
            <h3 className="text-2xl font-bold text-center mb-8">My Stack by Year</h3>
            <ol className="grid md:grid-cols-2 gap-6">
              {stackByYear.map((period) => (
                <li key={period.years}>
                  <Card className="h-full hover:border-primary transition-colors">
                    <CardContent className="p-6">
                      <Badge variant="outline" className="mb-3">
                        {period.years}
                      </Badge>
                      <h4 className="text-lg font-semibold">{period.title}</h4>
                      <p className="text-sm text-muted-foreground mt-2 leading-relaxed">{period.description}</p>
                      <div className="flex flex-wrap gap-2 mt-4">
                        {period.stack.map((tech) => (
                          <Badge key={tech} variant="secondary">
                            {tech}
                          </Badge>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </li>
              ))}
            </ol>
          </div>

          {/* All technologies cloud */}
          <div className={`transition-all duration-700 delay-400 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
            <h3 className="text-2xl font-bold text-center mb-8">Also Used</h3>
            <div className="flex flex-wrap justify-center gap-3">
              {alsoUsed.map((tech, index) => (
                <Badge
                  key={tech}
                  variant="secondary"
                  className="px-4 py-2 text-sm cursor-default hover:bg-primary hover:text-primary-foreground transition-all duration-300 hover:scale-105"
                  style={{ 
                    animationDelay: `${index * 50}ms`,
                  }}
                >
                  {tech}
                </Badge>
              ))}
            </div>
          </div>

          {/* Bottom CTA */}
          <div className={`mt-16 text-center transition-all duration-700 delay-500 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
            <Card className="bg-linear-to-br from-primary/5 via-background to-spectrum-3/5 border-primary/20 inline-block">
              <CardContent className="p-8">
                <Rocket className="h-10 w-10 text-primary mx-auto mb-4" />
                <h3 className="text-xl font-bold mb-2">Always Learning</h3>
                <p className="text-muted-foreground max-w-md">
                  Lately that means LLM features inside real products: provider adapters,
                  validated output, and background jobs that can fail safely.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}
