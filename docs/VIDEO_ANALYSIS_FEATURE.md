# AI Video Analysis Feature

## Overview
This document describes the realistic AI video analysis feature with 16-second processing animation.

## User Flow

1. **Upload Initiation**
   - User clicks "Upload Exercise Video" button on Dashboard
   - VideoUploadSheet opens for exercise type selection and video file selection
   - User selects exercise type and uploads video file
   - User clicks "Upload & Analyze"

2. **AI Processing (16 seconds)**
   - AnalysisResultsModal opens immediately
   - Shows 8 processing steps at 2 seconds each:
     1. "Uploading video to AI server..."
     2. "Extracting frames and preprocessing..."
     3. "Detecting body landmarks (33 keypoints)..."
     4. "Tracking joint angles and positions..."
     5. "Analyzing movement biomechanics..."
     6. "Calculating LESS, TJA, SLS scores..."
     7. "Comparing to clinical thresholds..."
     8. "Generating personalized report..."
   - Progress bar updates every 350ms (increments by 1% from 0% to 92%)
   - Displays educational tip during processing
   - Shows exercise type and video filename

3. **Results Display**
   - After 16 seconds, progress jumps to 100%
   - Modal transitions to results view showing:
     - Overall status (Cleared/Flagged)
     - Clinical assessment cards (LESS, TJA, SLS, COD)
     - Color-coded status indicators (green/red/amber)
     - Score vs. threshold comparisons
     - Detailed metrics with pass/fail status
     - Coaching cues for flagged items
     - Key findings
     - Next steps
     - "Sent to Coach" badge if flagged

4. **Completion**
   - Upload is added to Recent Uploads section with analysis data
   - User can view detailed results anytime by clicking the upload

## Technical Details

### Components
- **AnalysisResultsModal.tsx** - Main modal component with processing animation and results display
- **VideoUploadSheet.tsx** - Upload form (existing)
- **Dashboard.tsx** - Integration point with state management

### Timing
- Total duration: 16 seconds
- 8 steps × 2 seconds each = 16 seconds
- Progress bar: Updates every 350ms
  - 0% to 92%: Incremental updates (1% per 350ms)
  - 92% to 100%: Jumps when analysis completes

### Mock Data Generation
- Randomly generates pass/fail results
- Creates realistic clinical scores:
  - LESS: Score 1-5 (cleared) or 6-10 (flagged), threshold: 5
  - TJA: Score 1-6, threshold: 6
  - SLS: Score 5-12 (cleared) or 16-25 (flagged), threshold: 15
  - COD: Score 5-10, max: 10
- Includes detailed metrics and coaching cues

### Design System
- Teal/cyan gradient colors throughout
- Color-coded status badges:
  - Green: Cleared/Pass
  - Red: Flagged/Fail
  - Amber: Warning
- Consistent with app's design language
- Optimized for iPhone 16 Pro Max

## Educational Tips
The modal displays one random educational tip during processing:
- ACL injury statistics
- Prevention techniques
- Biomechanical insights
- Training recommendations
- Mental preparation importance

## Integration with Existing Features
- Uploads are stored in Dashboard state
- Analysis results include all data needed for coach review
- Flagged videos trigger "sent to coach" workflow
- Results can be viewed in Recent Uploads section
- Compatible with female athlete features and menstrual cycle tracking
