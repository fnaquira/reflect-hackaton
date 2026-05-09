"use client"

import { GameFlow } from "@/components/game/game-flow"
import { CopilotSidebarWrapper } from "@/components/copilot-sidebar-wrapper"
import { CopilotProvider } from "@/components/copilot-provider"

export default function GamePage() {
  return (
    <CopilotProvider>
      <GameFlow />
      <CopilotSidebarWrapper />
    </CopilotProvider>
  )
}
