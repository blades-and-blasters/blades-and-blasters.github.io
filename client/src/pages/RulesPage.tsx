import { Link } from "wouter";
import SkillsSection from "@/components/SkillsSection";
import { InlineRuleText } from "@/components/InlineRuleText";
// =============================================================================
// RulesPage.tsx — Core mechanics, conditions, combat rules, and clarifications
// =============================================================================

import { BookOpen, AlertCircle, Package } from "lucide-react";
import { cn } from "@/lib/utils";
import { suppliesSystem } from "@/lib/gameData";
import { coreMechanics, combatRules, conditionDefinitions } from "@/lib/ruleSections";
import { useEffect } from "react";

export default function RulesPage() {
  useEffect(()=>{const id=window.location.hash.slice(1);if(id)requestAnimationFrame(()=>document.getElementById(id)?.scrollIntoView({block:"start"}));},[]);
  return (
    <div className="bb-page">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-2 mb-2">
          <span className="ability-tag text-orange-400 border-orange-400/40 bg-orange-400/10">
            Core Rules
          </span>
        </div>

        <h1
          className="text-4xl font-bold text-foreground mb-2"
          style={{ fontFamily: "Rajdhani, sans-serif" }}
        >
          Core Rules
        </h1>

        <p className="text-muted-foreground max-w-2xl">
          Core mechanics, conditions, and combat rules for the system.
        </p>

        <div className="flex flex-wrap gap-3 mt-3 text-sm text-primary"><Link href="/quick-reference" className="underline">Quick Reference</Link><Link href="/environmental-hazards" className="underline">Environmental Hazards</Link></div>
        <div className="section-divider mt-5" />
      </div>

      {/* Conditions */}
      <div className="mb-8">
        <h2
          className="text-xl font-bold text-foreground mb-4"
          style={{ fontFamily: "Rajdhani, sans-serif" }}
        >
          Conditions
        </h2>

        <div className="bb-condition-columns">
          {conditionDefinitions.map((condition) => (
            <div
              key={condition.name}
              id={`condition-${condition.name.toLowerCase().replace(/[^a-z0-9]+/g,"-")}`}
              className="glass-card rounded-lg p-5 border border-border/50 bb-condition-card"
            >
              <div className="flex items-center gap-2 mb-2">
                <AlertCircle
                  size={14}
                  className="text-red-400 shrink-0"
                />

                <h3
                  className="font-bold text-foreground text-sm"
                  style={{ fontFamily: "Rajdhani, sans-serif" }}
                >
                  {condition.name}
                </h3>

                <span className="ability-tag text-red-400 border-red-400/40 bg-red-400/10 ml-auto">
                  condition
                </span>
              </div>

              <p className="text-sm text-muted-foreground leading-relaxed">
                <InlineRuleText text={condition.description} />
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Core Mechanics */}
      <div className="mb-8">
        <h2
          className="text-xl font-bold text-foreground mb-4"
          style={{ fontFamily: "Rajdhani, sans-serif" }}
        >
          Core Mechanics
        </h2>

        <div className="space-y-3">
          {coreMechanics.map((rule) => (
            <div
              key={rule.title}
              id={`core-${rule.title.toLowerCase().replace(/[^a-z0-9]+/g,"-")}`}
              className="glass-card rounded-lg p-5 border border-border/50"
            >
              <div className="flex items-start gap-3">
                <div className="shrink-0 mt-0.5">
                  <BookOpen size={14} className="text-green-400" />
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap mb-2">
                    <h3
                      className="font-bold text-foreground text-sm"
                      style={{ fontFamily: "Rajdhani, sans-serif" }}
                    >
                      {rule.title}
                    </h3>

                    <span
                      className={cn(
                        "ability-tag text-green-400 border-green-400/40 bg-green-400/10"
                      )}
                    >
                      mechanic
                    </span>
                  </div>

                  <p className="text-sm text-muted-foreground leading-relaxed">
                    <InlineRuleText text={rule.content} />
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Supplies */}
      <div className="mb-8">
        <h2
          className="text-2xl font-bold text-foreground mb-4"
          style={{ fontFamily: "Rajdhani, sans-serif" }}
        >
          <Package
            size={20}
            className="inline mr-2 text-green-400"
          />
          Supplies
        </h2>

        <div className="glass-card rounded-xl p-5 border border-border/50">
          <p className="text-sm text-muted-foreground mb-3">
            <InlineRuleText text={suppliesSystem.description} />
          </p>

          <div className="flex flex-wrap gap-4 text-sm">
            <div>
              <span className="text-foreground/60">
                Max carried:
              </span>{" "}
              <span className="font-semibold text-foreground">
                {suppliesSystem.maxCarried} units
              </span>
            </div>

            <div>
              <span className="text-foreground/60">
                Ship storage:
              </span>{" "}
              <span className="font-semibold text-foreground">
                {suppliesSystem.shipStorage} units
              </span>
            </div>
          </div>

          <p className="text-sm text-muted-foreground mt-3">
            <InlineRuleText text={suppliesSystem.resupplyNote} />
          </p>
        </div>
      </div>

      <SkillsSection/>
      {/* Combat Rules */}
      <div className="mb-8">
        <h2
          className="text-xl font-bold text-foreground mb-3"
          style={{ fontFamily: "Rajdhani, sans-serif" }}
        >
          Combat Rules
        </h2>

        {/* Quick Nav */}
        <div className="flex flex-wrap gap-2 mb-6">
          {combatRules.map((section) => (
            <a
              key={section.id}
              href={`#${section.id}`}
              className="ability-tag text-muted-foreground border-border/50 hover:text-foreground hover:border-border transition-colors cursor-pointer"
            >
              {section.title}
            </a>
          ))}
        </div>

        <div className="space-y-4">
          {combatRules.map((section) => (
            <div
              key={section.id}
              id={section.id}
              className="glass-card rounded-xl p-5 border border-border/50"
            >
              <h3
                className="text-base font-bold text-foreground mb-2"
                style={{ fontFamily: "Rajdhani, sans-serif" }}
              >
                {section.title}
              </h3>

              <div className="text-sm text-muted-foreground leading-relaxed whitespace-pre-line">
                <InlineRuleText text={section.content} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}