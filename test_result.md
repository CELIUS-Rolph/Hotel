#====================================================================================================
# START - Testing Protocol - DO NOT EDIT OR REMOVE THIS SECTION
#====================================================================================================

# THIS SECTION CONTAINS CRITICAL TESTING INSTRUCTIONS FOR BOTH AGENTS
# BOTH MAIN_AGENT AND TESTING_AGENT MUST PRESERVE THIS ENTIRE BLOCK

# Communication Protocol:
# If the `testing_agent` is available, main agent should delegate all testing tasks to it.
#
# You have access to a file called `test_result.md`. This file contains the complete testing state
# and history, and is the primary means of communication between main and the testing agent.
#
# Main and testing agents must follow this exact format to maintain testing data. 
# The testing data must be entered in yaml format Below is the data structure:
# 
## user_problem_statement: {problem_statement}
## backend:
##   - task: "Task name"
##     implemented: true
##     working: true  # or false or "NA"
##     file: "file_path.py"
##     stuck_count: 0
##     priority: "high"  # or "medium" or "low"
##     needs_retesting: false
##     status_history:
##         -working: true  # or false or "NA"
##         -agent: "main"  # or "testing" or "user"
##         -comment: "Detailed comment about status"
##
## frontend:
##   - task: "Task name"
##     implemented: true
##     working: true  # or false or "NA"
##     file: "file_path.js"
##     stuck_count: 0
##     priority: "high"  # or "medium" or "low"
##     needs_retesting: false
##     status_history:
##         -working: true  # or false or "NA"
##         -agent: "main"  # or "testing" or "user"
##         -comment: "Detailed comment about status"
##
## metadata:
##   created_by: "main_agent"
##   version: "1.0"
##   test_sequence: 0
##   run_ui: false
##
## test_plan:
##   current_focus:
##     - "Task name 1"
##     - "Task name 2"
##   stuck_tasks:
##     - "Task name with persistent issues"
##   test_all: false
##   test_priority: "high_first"  # or "sequential" or "stuck_first"
##
## agent_communication:
##     -agent: "main"  # or "testing" or "user"
##     -message: "Communication message between agents"

# Protocol Guidelines for Main agent
#
# 1. Update Test Result File Before Testing:
#    - Main agent must always update the `test_result.md` file before calling the testing agent
#    - Add implementation details to the status_history
#    - Set `needs_retesting` to true for tasks that need testing
#    - Update the `test_plan` section to guide testing priorities
#    - Add a message to `agent_communication` explaining what you've done
#
# 2. Incorporate User Feedback:
#    - When a user provides feedback that something is or isn't working, add this information to the relevant task's status_history
#    - Update the working status based on user feedback
#    - If a user reports an issue with a task that was marked as working, increment the stuck_count
#    - Whenever user reports issue in the app, if we have testing agent and task_result.md file so find the appropriate task for that and append in status_history of that task to contain the user concern and problem as well 
#
# 3. Track Stuck Tasks:
#    - Monitor which tasks have high stuck_count values or where you are fixing same issue again and again, analyze that when you read task_result.md
#    - For persistent issues, use websearch tool to find solutions
#    - Pay special attention to tasks in the stuck_tasks list
#    - When you fix an issue with a stuck task, don't reset the stuck_count until the testing agent confirms it's working
#
# 4. Provide Context to Testing Agent:
#    - When calling the testing agent, provide clear instructions about:
#      - Which tasks need testing (reference the test_plan)
#      - Any authentication details or configuration needed
#      - Specific test scenarios to focus on
#      - Any known issues or edge cases to verify
#
# 5. Call the testing agent with specific instructions referring to test_result.md
#
# IMPORTANT: Main agent must ALWAYS update test_result.md BEFORE calling the testing agent, as it relies on this file to understand what to test next.

#====================================================================================================
# END - Testing Protocol - DO NOT EDIT OR REMOVE THIS SECTION
#====================================================================================================



#====================================================================================================
# Testing Data - Main Agent and testing sub agent both should log testing data below this section
#====================================================================================================

user_problem_statement: "Créer un site web moderne pour La Coline Hôtel avec système de réservation complet bilingue (FR/EN), chambres, services, galerie, et backend MongoDB avec API FastAPI"

backend:
  - task: "MongoDB Models and Database Setup"
    implemented: true
    working: "NA"
    file: "/app/backend/models.py, /app/backend/database.py"
    stuck_count: 0
    priority: "high"
    needs_retesting: true
    status_history:
        - working: "NA"
          agent: "main"
          comment: "Created Pydantic models for Room, Reservation, Availability. DatabaseManager with init_database() to populate default rooms and availability calendar for 365 days. Includes validation for dates and email."

  - task: "Hotel API Endpoints"
    implemented: true
    working: "NA"
    file: "/app/backend/routes.py, /app/backend/server.py"
    stuck_count: 0
    priority: "high"
    needs_retesting: true
    status_history:
        - working: "NA"
          agent: "main"
          comment: "FastAPI endpoints: GET /api/rooms, POST /api/availability/check, POST /api/reservations, GET /api/reservations, PUT /api/reservations/{id}/status. Server with CORS, lifespan events, and logging."

  - task: "Room Management System"
    implemented: true
    working: "NA"
    file: "/app/backend/database.py"
    stuck_count: 0
    priority: "high"
    needs_retesting: true
    status_history:
        - working: "NA"
          agent: "main"
          comment: "Database populated with 6 rooms: 3 Standard (101-103), 2 Supérieure (201-202), 1 Suite Présidentielle (301). All at 2000 gdes with proper amenities and max_guests."

  - task: "Reservation System with Availability"
    implemented: true
    working: "NA"
    file: "/app/backend/database.py"
    stuck_count: 0
    priority: "high"
    needs_retesting: true
    status_history:
        - working: "NA"
          agent: "main"
          comment: "Real-time availability checking with date range validation. Blocks room dates when reservation created. Supports multiple rooms per type with conflict prevention."

frontend:
  - task: "Bilingual Hotel Website (FR/EN)"
    implemented: true
    working: "NA"
    file: "/app/frontend/src/components/*.js, /app/frontend/src/contexts/LanguageContext.js"
    stuck_count: 0
    priority: "high"
    needs_retesting: true
    status_history:
        - working: "NA"
          agent: "main"
          comment: "Complete hotel website with Header, Hero, About, Rooms, Services, Gallery, Testimonials, Contact, Footer. Language switcher working. Turquoise/white/gold design as requested."

  - task: "Frontend API Integration"
    implemented: true
    working: "NA"
    file: "/app/frontend/src/services/api.js, /app/frontend/src/components/Reservation.js"
    stuck_count: 0
    priority: "high"
    needs_retesting: true
    status_history:
        - working: "NA"
          agent: "main"
          comment: "Replaced mock functions with real API calls. axios service with error handling, request/response interceptors. Reservation form now calls backend for availability and booking."

  - task: "Reservation Form with Real-time Availability"
    implemented: true
    working: "NA"
    file: "/app/frontend/src/components/Reservation.js"
    stuck_count: 0
    priority: "high"
    needs_retesting: true
    status_history:
        - working: "NA"
          agent: "main"
          comment: "Interactive reservation form with date validation, availability checking, real-time price calculation. Shows available rooms and total cost. Form validation and error handling."

metadata:
  created_by: "main_agent"
  version: "1.0"
  test_sequence: 0
  run_ui: false

test_plan:
  current_focus:
    - "Hotel API Endpoints"
    - "Reservation System with Availability"
    - "Frontend API Integration"
    - "Reservation Form with Real-time Availability"
  stuck_tasks: []
  test_all: false
  test_priority: "high_first"

agent_communication:
    - agent: "main"
      message: "Implemented complete hotel reservation system with MongoDB backend. Created 6 rooms, availability calendar, and real-time booking system. Frontend integrated with backend API. Ready for comprehensive backend testing of all CRUD operations, availability checking, and reservation flow."