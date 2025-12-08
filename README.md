# Meal Mate – Smart Recipe & Meal Planner

Meal Mate is a small Next.js app built for **CPAN 144 – Advanced Front End Programming**.  
The goal is to make weekly meal planning feel less overwhelming by giving you:

- A simple **home dashboard** with a quick idea generator
- A **recipe browser** with basic search and filters
- A **weekly meal planner** that updates live as you type

The project is being developed in phases. This repository currently reflects **Phase 2** of the assignment.

---

## Tech Stack

- **Framework:** Next.js 16 (App Router) with React
- **Language:** TypeScript
- **Styling:** Custom CSS + Tailwind-style utility classes + CSS Modules
- **State Management:** React hooks (`useState`, `useMemo`)
- **API Prep:** Placeholder module ready for integration with the Spoonacular API (Phase 3)

---

## Project Structure (high level)

```text
meal-mate/
  app/
    page.tsx              # Home page
    recipes/
      page.tsx            # Recipes list + search/filter
      [id]/
        page.tsx          # Dynamic recipe details page
    planner/
      page.tsx            # Weekly meal planner
  components/
    navbar.tsx
    footer.tsx
    homequickidea.tsx
    mealplanner.tsx
    recipesearch.tsx
    recipesearch.module.css
  data/
    sampleRecipes.ts      # Local sample recipe data + helpers
  lib/
    apiPlaceHolder.ts     # Placeholder for future Spoonacular API calls
  public/
  globals.css
  layout.tsx
  README.md
