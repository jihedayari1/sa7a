# 🧠 Burnout Management System (Sa7a)

**AI-Powered Employee Wellness & Burnout Prevention Platform**

> *Sa7a* (صحة) means "Health" in Arabic - A comprehensive solution for monitoring and preventing employee burnout using Google Gemini AI.

## 📋 Overview

An intelligent React-based dashboard that analyzes employee wellness data across 5001+ employees, providing actionable insights to prevent burnout and optimize team performance. Features deep AI analysis powered by Google Gemini 2.0 Flash for predictive analytics, pattern detection, and personalized recommendations.

## ✨ Key Features

### 🤖 AI-Powered Analysis
- **Google Gemini 2.0 Integration** - Deep learning analysis of workforce patterns
- **9 Analysis Dimensions** - From critical cases to cultural recommendations
- **Real-time Pattern Detection** - Early warning signals before burnout escalates
- **Predictive Analytics** - Forecast burnout trajectories and at-risk employees

### 📊 Comprehensive Dashboards
- **Employee Directory** (5001 employees with advanced filters & pagination)
- **Burnout Analysis** (Critical cases with AI-enhanced insights)
- **Workload Redistribution** (Same-department matching algorithm)
- **Meeting Optimization** (Reduce meeting overload with specific strategies)
- **Vacation Planning** (Urgency-based recommendations)
- **Department Health** (Team morale indicators & insights)

### 🎨 Modern UI/UX
- **Gradient Design System** (Cyan/Blue primary, Purple/Pink for AI features)
- **Color-Coded Status** (Emerald = Healthy, Amber = Warning, Red = Critical)
- **Responsive Layout** (Mobile/Tablet/Desktop optimized)
- **Interactive Visualizations** (Charts, cards, badges with smooth animations)

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- npm or yarn
- Google Gemini API key

### Installation

```bash
# Clone the repository
git clone https://github.com/jihedayari1/sa7a.git
cd sa7a

# Switch to burnout-analysis branch
git checkout burnout-analysis

# Install dependencies
npm install

# Set up environment variables
# Create .env file and add:
VITE_GEMINI_API_KEY=your_gemini_api_key_here

# Start development server
npm run dev
```

The application will be available at `http://localhost:3000` (or next available port).

## 📁 Project Structure

```
sa7a/
├── src/
│   ├── components/
│   │   ├── BurnoutAnalysisDashboard.jsx  # Main dashboard (970+ lines)
│   │   ├── EmployeeMoodGrid.jsx          # Employee directory with filters
│   │   ├── EmployeeDetail.jsx            # Individual employee analysis
│   │   └── DepartmentOverview.jsx        # Department health cards
│   ├── utils/
│   │   ├── aiOrchestrator.js             # Gemini AI integration (334 lines)
│   │   ├── burnoutAnalysis.js            # Core analysis engine (495 lines)
│   │   └── emotionEngine.js              # Emotion mapping
│   ├── data/
│   │   └── loadEmployees.js              # Generate 5001 employees from CSV
│   └── assets/
│       └── avatars/                       # Employee avatar images
├── IMPLEMENTATION_SUMMARY.md             # Complete project documentation
├── AI_CAPABILITIES.md                    # AI features roadmap
├── PROMPT_ENHANCEMENT_LOG.md             # AI prompt engineering details
├── TESTING_GUIDE.md                      # Testing instructions
└── package.json
```

## 🧪 Testing

### Generate AI Report
1. Navigate to the dashboard at `/`
2. Click **"🧠 Generate AI Report"** button
3. Wait 5-10 seconds for Gemini API analysis
4. Explore all 7 tabs:
   - **Overview** - Executive summary with predictive analytics
   - **Critical Cases** - AI-enhanced individual analysis
   - **Workload Equity** - Same-department redistribution
   - **Vacation Needs** - Urgency-based planning
   - **Meeting Optimization** - Specific reduction strategies
   - **Early Warnings** - Pattern detection with risk levels
   - **Departments** - Health status and AI insights

### Key Metrics to Verify
- ✅ Meeting Optimization: 8-12 entries with UNIQUE strategies
- ✅ Early Warning Signals: 4-6 DISTINCT patterns with employee IDs
- ✅ Workload Redistribution: Same-department matching only
- ✅ All numbers formatted to 2 decimals

## 📊 Data Schema

The system analyzes employees based on:
- **Employee_ID** - Unique identifier (EMP-XXXXX)
- **Department** - Engineering, Product, Data Science, Marketing, Sales, HR, Finance, Operations
- **Role** - Various job titles
- **Weekly_Hours** - Average weekly work hours
- **Meeting_Hours** - Weekly time spent in meetings
- **Project_Count** - Number of concurrent projects
- **Burnout_Score** - 0-10 scale (calculated metric)
- **Vacation_Days_Taken** - Annual vacation utilization
- **Peer_Support_Score** - Team collaboration rating
- **Professional_Growth_Rating** - Career development satisfaction

## 🎯 AI Capabilities

### Currently Implemented ✅
1. **Executive Summary** - Key insights and priorities
2. **Critical Case Analysis** - Symptoms, root causes, action plans
3. **Workload Redistribution** - Evidence-based task transfers
4. **Vacation Planning** - Optimal dates with coverage
5. **Meeting Optimization** - Role-specific strategies
6. **Early Warning Signals** - 6 pattern categories
7. **Department Insights** - Health status and team morale
8. **Predictive Analytics** - Burnout trajectory forecasting
9. **Cultural Recommendations** - Quick wins and long-term initiatives

### Proposed Enhancements 🚀
10. Manager Coaching & Leadership Insights
11. Real-Time Alerts & Anomaly Detection
12. Cost Impact Analysis & ROI Modeling
13. Team Compatibility Analysis
14. Personalized Wellness Programs
15. Succession Planning
16. Skill Gap Analysis
17. Scenario Modeling (What-If Analysis)
18. Comparative Benchmarking

*See [AI_CAPABILITIES.md](AI_CAPABILITIES.md) for detailed implementation roadmap.*

## 🔧 Configuration

### Environment Variables
```env
VITE_GEMINI_API_KEY=your_api_key_here
```

### Gemini API Configuration
- **Model**: gemini-2.0-flash-exp
- **Temperature**: 0.85 (creative analysis)
- **Max Output Tokens**: 8192
- **Endpoint**: https://generativelanguage.googleapis.com/v1beta/models/

## 🎨 Design System

### Color Palette
- **Primary**: Cyan/Blue gradients (#06b6d4 to #3b82f6)
- **AI Features**: Purple/Pink gradients (#8b5cf6 to #ec4899)
- **Success**: Emerald (#10b981)
- **Warning**: Amber (#f59e0b)
- **Critical**: Red (#ef4444)

### Typography
- **Headings**: Bold, gradient text-clip
- **Body**: Sans-serif with opacity hierarchy
- **Numbers**: 2 decimal precision, large sizes for metrics

## 📈 Performance

- **Dataset**: 5001 employees
- **Page Load**: <2s with pagination
- **AI Report Generation**: 5-10s (Gemini API)
- **Filter Response**: <100ms
- **Memory**: Optimized with pagination (50 employees/page)

## 🤝 Contributing

Contributions welcome! Please:
1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

MIT License - Feel free to use this project for personal or commercial purposes.

## 👥 Authors

- **Jihed Ayari** - Initial work - [jihedayari1](https://github.com/jihedayari1)

## 🙏 Acknowledgments

- Google Gemini AI for powerful language model
- React & Vite for excellent development experience
- Tailwind CSS for rapid UI development
- The open-source community

## 📞 Support

- **Documentation**: See [IMPLEMENTATION_SUMMARY.md](IMPLEMENTATION_SUMMARY.md)
- **Testing Guide**: See [TESTING_GUIDE.md](TESTING_GUIDE.md)
- **AI Details**: See [AI_CAPABILITIES.md](AI_CAPABILITIES.md)
- **Issues**: [GitHub Issues](https://github.com/jihedayari1/sa7a/issues)

## 🗺️ Roadmap

### Phase 1 (Current)
- [x] Core burnout analysis engine
- [x] Gemini AI integration
- [x] Employee directory with 5001 records
- [x] 7 analytical dashboards
- [x] Meeting optimization & early warnings

### Phase 2 (Q1 2026)
- [ ] Real-time alerts system
- [ ] Manager coaching features
- [ ] Cost impact analysis
- [ ] Export to PDF functionality

### Phase 3 (Q2 2026)
- [ ] Team compatibility analysis
- [ ] Succession planning tools
- [ ] Scenario modeling
- [ ] Historical trend tracking

---

**Made with ❤️ for employee wellness and burnout prevention**

*Star ⭐ this repository if you find it helpful!*
