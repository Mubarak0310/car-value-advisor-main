# 🚗 AutoValuate - Car Value Advisor

Precision car valuation powered by Machine Learning and multi-model ensemble analysis.

---

## ⚡ Quick Start: How to Run the Project

Follow these steps to get the application running on your local machine:

### 1. Prerequisites
Ensure you have the following installed:
- [Node.js](https://nodejs.org/) (v18.0.0 or higher)
- [npm](https://www.npmjs.com/) (comes with Node.js)

### 2. Installation
Open your terminal in the project directory and run:

```bash
# Install all required dependencies
npm install
```

### 3. Launch Development Server
Start the local development server with:

```bash
# Run the app locally
npm run dev
```

The application will be available at: **[http://localhost:8080](http://localhost:8080)**

---

## 🛠️ Project Features

- **Premium Landing Page**: A modern entrance highlighting the value proposition of the tool.
- **Precision Appraisal**: Input car details (Brand, Model, Year, Kilometers) to get an instant market value estimate.
- **Tabbed Analysis Dashboard**:
  - **Valuation**: View the calculated market value and vehicle summary.
  - **Market Analysis**: Dynamic charts for Price Trends and Depreciation Curves.
  - **AI Architecture**: Insights into the performance of different ML models (Random Forest, Gradient Boosting, etc.).
- **Responsive Design**: Fully optimized for mobile, tablet, and desktop viewing.

---

## 🏗️ Technology Stack

- **Core**: React 18, Vite, TypeScript
- **UI Components**: shadcn/ui, Radix UI
- **Styling**: Tailwind CSS (with custom animations)
- **Data Visualization**: Recharts
- **Icons**: Lucide React
- **Animations**: Framer Motion
- **Form Handling**: React Hook Form, Zod

---

## 📁 Key Folder Structure

- `/src/pages`: Contains the `Landing.tsx` and `Index.tsx` (Advisor) pages.
- `/src/components`: UI components like Appraisal Form, Charts, and Results.
- `/src/components/ui`: Core design system components from shadcn.
- `index.html`: Main entry point with SEO and branding configuration.

---

## 🚀 Deployment

To create a production-ready bundle, run:

```bash
npm run build
```

This will generate a `dist` folder containing optimized HTML, CSS, and JS files.
