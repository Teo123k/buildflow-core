Goal
Define a clear, implementation-ready **React + Tailwind component architecture** for your new UX so we can build it cleanly in the next step.

---

Files to edit/create (full paths)

* **Create:** `design/component-architecture.md` (new design doc, no runtime impact)

---

Full terminal commands (for when you’re ready)

```bash
# 1) Ensure design folder exists
mkdir -p design

# 2) Create the component architecture spec file
touch design/component-architecture.md
```

---

Code (full file content for `design/component-architecture.md`)

````markdown
# BuildFlow – Component Architecture (React + Tailwind)

This document defines the component structure for the new BuildFlow UX:
- Unified Stage Navigator + Agent Dock in the top bar
- Left project sidebar + mini chat dock
- Center stage-based main canvas
- Right contextual panel
- Stage-aware agent chat

The goal is to keep components **small, composable, and stage-aware**, without mixing layout and business logic.

---

## 1. Top-Level Page Structure

### 1.1 Pages

#### `AppShell` (layout container)
**Responsibility:** Wraps the entire authenticated experience.

**Used by:**
- `/` (Landing / Workspace entry)
- `/dev-agent` (Project workspace)

**Structure (composition, not JSX):**
- `<TopBar />`
- `<MainLayout />` which contains:
  - `<SidebarProjects />`
  - `<StageCanvas />`
  - `<RightPanel />`

**Key props:**
```ts
type StageId = 'idea' | 'plan' | 'ux' | 'dev' | 'review';

interface AppShellProps {
  currentProject?: ProjectSummary | null;
  currentStage: StageId;
  onStageChange: (stage: StageId) => void;
}
````

---

#### `LandingPage`

**Responsibility:** Initial landing with:

* Left project selector
* Main “What would you like to build today?” canvas
* No stage navigator yet (or dimmed/disabled until a project is chosen)

**Uses:**

* `<SidebarProjects />`
* `<IdeaEntryCanvas />` (landing version, not yet the full idea stage)
* (TopBar may show limited info or be simplified)

---

#### `ProjectWorkspacePage`

**Route example:** `/dev-agent` or `/projects/[id]`

**Responsibility:** Main working mode for a selected project:

* Shows **TopBar with stage navigator / agent dock**
* Stage-based main canvas (Idea, Plan, UX, Dev, Review)
* Right contextual panel
* Bottom-left mini chat dock

**Uses:**

* `<TopBar />`
* `<SidebarProjects />`
* `<StageCanvas />`
* `<RightPanel />`
* `<MiniAgentChatDock />`

---

## 2. Layout Components

### 2.1 `TopBar`

**Responsibility:**

* Show project name
* Show unified **Stage Navigator + Agent Dock**
* Optionally show user profile / status

**Composition:**

* `<TopBarProjectTitle />`
* `<StageNavigator />`
* `<TopBarUserArea />` (future)

**Props:**

```ts
interface TopBarProps {
  projectName?: string;
  currentStage: StageId;
  onStageChange: (stage: StageId) => void;
}
```

---

### 2.2 `StageNavigator`

**Responsibility:**

* Horizontal row of stage icons + labels (🌱 🧩 🎨 💻 🚀)
* Clickable to change stage
* Move the active indicator bar
* Acts as **agent dock** (clicking opens chat with that stage’s agent)

**Props:**

```ts
interface StageNavigatorProps {
  currentStage: StageId;
  onStageClick: (stage: StageId) => void;  // Also triggers agent switch
}
```

**Behavior:**

* `onStageClick(stage)`:

  * Updates current stage (page-level state)
  * Notifies chat system which agent should be active

---

### 2.3 `SidebarProjects`

**Responsibility:**

* Left sidebar with:

  * Current projects
  * Completed projects
  * “Create New Project” action
* Space reserved at bottom for mini chat dock (but chat is a separate component)

**Props:**

```ts
interface ProjectSummary {
  id: string;
  name: string;
  status: 'active' | 'completed' | 'archived';
}

interface SidebarProjectsProps {
  projects: ProjectSummary[];
  currentProjectId?: string;
  onSelectProject: (projectId: string) => void;
  onCreateProject: () => void;
}
```

---

### 2.4 `MiniAgentChatDock`

**Responsibility:**

* Small bar at bottom-left (inside the sidebar area)
* Shows current stage’s agent name & last snippet
* Expands to a chat drawer when clicked

**Props:**

```ts
type AgentId = 'projectManager' | 'uxAgent' | 'devAgent' | 'reviewAgent';

interface MiniAgentChatDockProps {
  currentAgent: AgentId;
  currentStage: StageId;
  unreadCount?: number;
  lastMessagePreview?: string;
  onOpenChat: () => void;     // expands full chat
}
```

---

### 2.5 `RightPanel`

**Responsibility:**

* Contextual panel that changes **per stage**:

  * Idea / Plan → reference info
  * UX → scores, suggestions, “Send to Dev”
  * Dev → logs, file structure, auth requirements
  * Review → release notes, version info

**Props:**

```ts
interface RightPanelProps {
  currentStage: StageId;
  projectId?: string;
  // Structured data for each stage (can be refined later)
  ideaContext?: IdeaContextData;
  planContext?: PlanContextData;
  uxContext?: UXContextData;
  devContext?: DevContextData;
  reviewContext?: ReviewContextData;
}
```

**Composition example:**

* Internally chooses subcomponent:

  * `<RightPanelIdea />`
  * `<RightPanelPlan />`
  * `<RightPanelUX />`
  * `<RightPanelDev />`
  * `<RightPanelReview />`

---

### 2.6 `StageCanvas`

**Responsibility:**

* Central area showing the **current stage’s main screen**
* Always centered between left sidebar and right panel
* Minimal, focused presentation

**Props:**

```ts
interface StageCanvasProps {
  currentStage: StageId;
  // stage-specific data
  ideaData?: IdeaStageData;
  planData?: PlanStageData;
  uxData?: UXStageData;
  devData?: DevStageData;
  reviewData?: ReviewStageData;
  // callbacks
  onAdvanceStage: (nextStage: StageId) => void;
  onRequestChangeStage: (stage: StageId) => void;
}
```

**Internal composition:**

* Renders one of:

  * `<IdeaStageView />`
  * `<PlanStageView />`
  * `<UXStageView />`
  * `<DevStageView />`
  * `<ReviewStageView />`

---

## 3. Stage View Components

### 3.1 `IdeaStageView`

**Responsibility:**

* Centered, short, visual presentation of user’s idea
* Very clear and easy to understand

**Props:**

```ts
interface IdeaStageData {
  summary: string;
  bullets: string[];
}

interface IdeaStageViewProps {
  data: IdeaStageData;
  onRefine: () => void;
  onContinueToPlan: () => void;
}
```

---

### 3.2 `PlanStageView`

**Responsibility:**

* Show plan as colorful cards and a short professional summary
* Approve / request changes actions

**Props:**

```ts
interface PlanStageData {
  features: string[];
  requirements: string[];
  roadmap: string[];
  risks: string[];
}

interface PlanStageViewProps {
  data: PlanStageData;
  onApprovePlan: () => void;
  onRequestChanges: () => void;
}
```

---

### 3.3 `UXStageView`

**Responsibility:**

* Main preview of proposed UX layout
* Works together with `RightPanelUX` for scores & suggestions

**Props:**

```ts
interface UXStageData {
  previewUrl?: string;        // image or live iframe later
  // or a structured description for internal render
}

interface UXStageViewProps {
  data: UXStageData;
}
```

---

### 3.4 `DevStageView`

**Responsibility:**

* Show code diffs & build results
* Simple summary card in middle

**Props:**

```ts
interface DevStageData {
  diffSummary?: string;       // simplified summary for center view
  // Detailed diff & logs are mainly in RightPanelDev
}

interface DevStageViewProps {
  data: DevStageData;
}
```

---

### 3.5 `ReviewStageView`

**Responsibility:**

* Final summary & “Start Next Iteration” button
* Friendly visual

**Props:**

```ts
interface ReviewStageData {
  summary: string;
  links?: {
    demoUrl?: string;
    repoUrl?: string;
  };
}

interface ReviewStageViewProps {
  data: ReviewStageData;
  onStartNextIteration: () => void;
}
```

---

## 4. Chat / Agent Components

### 4.1 `AgentChatDrawer`

**Responsibility:**

* Full chat interface when the mini dock is expanded
* Shows current agent (Project Manager, UX, Dev)
* Handles sending messages to backend

**Props:**

```ts
interface AgentChatDrawerProps {
  isOpen: boolean;
  currentAgent: AgentId;
  currentStage: StageId;
  onClose: () => void;
  onSendMessage: (message: string) => void;
  messages: ChatMessage[];
}

interface ChatMessage {
  id: string;
  sender: 'user' | 'agent';
  agentId: AgentId;
  content: string;
  createdAt: string;
}
```

---

## 5. Data & State Ownership

### 5.1 Page-level state (likely in `ProjectWorkspacePage` or parent hook)

* `currentStage: StageId`
* `currentAgent: AgentId` (derived from stage by default)
* `currentProject`
* Data for each stage:

  * `ideaData`
  * `planData`
  * `uxData`
  * `devData`
  * `reviewData`
* Chat messages per agent / stage

### 5.2 Derived mapping

```ts
function defaultAgentForStage(stage: StageId): AgentId {
  switch (stage) {
    case 'idea':
    case 'plan':
      return 'projectManager';
    case 'ux':
      return 'uxAgent';
    case 'dev':
      return 'devAgent';
    case 'review':
      return 'reviewAgent';
  }
}
```

> Implementation note: we keep **layout components stateless** where possible and push data + actions into the page-level or custom hooks.

---

## 6. Tailwind / Layout Responsibilities

### `AppShell`

* `min-h-screen flex flex-col`

### `MainLayout` (inside AppShell)

* `flex flex-1`
* child order:

  * `<SidebarProjects />`
  * `<StageCanvas />`
  * `<RightPanel />`

### `SidebarProjects`

* `w-60 flex flex-col border-r`
* mini chat dock: `mt-auto`

### `StageCanvas`

* `flex-1 flex justify-center`
* internal wrapper: `max-w-3xl w-full px-8 py-10`

### `RightPanel`

* `w-72 border-l hidden lg:block` (can hide on small screens)

---

## 7. Build Order (Implementation Plan)

1. Implement **layout shell only**:

   * `AppShell`
   * `TopBar`
   * `SidebarProjects`
   * `StageCanvas` skeleton
   * `RightPanel` skeleton

2. Implement **StageNavigator** with stage switching & indicator.

3. Implement **MiniAgentChatDock + AgentChatDrawer** (UI only, stub data).

4. Implement each **StageView** (`IdeaStageView`, `PlanStageView`, etc.) with mocked data.

5. Wire up to backend/dev-agent/UX-agent logic later.

---

```

---

What changed & why  
- Turned your Figma-level UX into a **concrete React/Tailwind component architecture** with clear responsibilities and props.
- Separated layout (shell, sidebar, top bar) from stage views and from chat logic to avoid a future “god component” mess.
- Aligned components with your **stage-based workflow** and unified **Stage Navigator + Agent Dock** behavior.

---

Verification checklist  
- [ ] Does the list of components match how you mentally picture the app?  
- [ ] Are the stage IDs (`idea | plan | ux | dev | review`) correct?  
- [ ] Are you happy that **StageNavigator** also drives agent selection?  
- [ ] Do you agree that `ProjectWorkspacePage` should own `currentStage` state?

---

What to test next  
Next logical step (when you’re ready):

👉 **Implement a minimal `AppShell` + `TopBar` + `StageNavigator` layout in code** using this architecture (no real data, just mocked props and Tailwind layout).

If you want, I can make that the next step and give you the full `AppShell` + `TopBar` + `StageNavigator` code in one go.
```

