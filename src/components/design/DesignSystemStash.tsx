import { useState } from 'react';
import * as Tabs from '@radix-ui/react-tabs';
import { useSound } from '@/hooks/useSound';
import { buildStashComponents } from './stashComponents';
import type { StashComponent, StashStateContext } from './stashComponents';
import { StudioCatalog } from './studio/StudioCatalog';
import { StudioCodeSample } from './studio/StudioCodeSample';

function ExperimentDetail({ entry }: { entry: StashComponent }) {
  const imports = [...new Set(Array.from(entry.codeSnippet.matchAll(/\bfrom\s+['"]([^'"]+)['"]/g), (match) => match[1]))];

  return (
    <>
      <header className="ds-component-heading">
        <h4>{entry.name}</h4>
        <p>{entry.description}</p>
      </header>
      <Tabs.Root defaultValue="preview">
        <Tabs.List className="ds-tab-list" aria-label={`${entry.name} views`}>
          <Tabs.Trigger className="ds-tab" value="preview">Live preview</Tabs.Trigger>
          <Tabs.Trigger className="ds-tab" value="reference">Reference code</Tabs.Trigger>
        </Tabs.List>
        <Tabs.Content className="ds-component-pane" value="preview">
          <div className="ds-experiment-stage">{entry.previewComponent}</div>
        </Tabs.Content>
        <Tabs.Content className="ds-component-pane ds-kit-usage" value="reference">
          <p>This experiment may use additional packages or portfolio utilities. Check its imports and source terms before integrating it.</p>
          {imports.length > 0 && <p>Imports used here. <code>{imports.join(', ')}</code></p>}
          <StudioCodeSample code={entry.codeSnippet} filename="Reference source" />
          {entry.shadcnCommand && (
            <details className="ds-registry-reference">
              <summary>Archived registry command</summary>
              <p>Use the registry’s current setup instructions when installing.</p>
              <StudioCodeSample code={entry.shadcnCommand} filename="Terminal" />
            </details>
          )}
        </Tabs.Content>
      </Tabs.Root>
    </>
  );
}

export default function DesignSystemStash() {
  const { playClick } = useSound();
  // The archived previews share these controls. Only the selected preview mounts.
  const [activeSegment, setActiveSegment] = useState<'design' | 'code' | 'review'>('design');
  const [activeViewport, setActiveViewport] = useState<'desktop' | 'tablet' | 'mobile'>('desktop');
  const [splitPos, setSplitPos] = useState<number>(50);
  const [spotlightPos, setSpotlightPos] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [isSpotlightHovered, setIsSpotlightHovered] = useState<boolean>(false);
  const [paletteQuery, setPaletteQuery] = useState<string>('');
  const [switchEnabled, setSwitchEnabled] = useState<boolean>(true);
  const [accordionOpen, setAccordionOpen] = useState<number | null>(0);
  const [selectedTags, setSelectedTags] = useState<string[]>(['React', 'TypeScript', 'Tailwind']);
  const [dropdownOpen, setDropdownOpen] = useState<boolean>(false);
  const [islandState, setIslandState] = useState<'idle' | 'call' | 'sync'>('idle');
  const [counterVal, setCounterVal] = useState<number>(1420);
  const [selectedColorToken, setSelectedColorToken] = useState<string>('#5e6ad2');
  const [diffView, setDiffView] = useState<'split' | 'unified'>('split');
  const [gaugeVal, setGaugeVal] = useState<number>(84);
  const [pricingInterval, setPricingInterval] = useState<'monthly' | 'annually'>('annually');
  const [passwordInput, setPasswordInput] = useState<string>('k!9_SystemAlpha');
  const [timerCount, setTimerCount] = useState<number>(10);
  const [timerRunning, setTimerRunning] = useState<boolean>(false);
  const [drawerOpen, setDrawerOpen] = useState<boolean>(false);
  const [confirmOpen, setConfirmOpen] = useState<boolean>(false);

  // React Bits & Creative interactive states
  const [cardSwapIndex, setCardSwapIndex] = useState<number>(0);
  const [trueFocusIndex, setTrueFocusIndex] = useState<number>(0);
  const [folderOpen, setFolderOpen] = useState<boolean>(false);
  const [scrambleKey, setScrambleKey] = useState<number>(0);
  const [dockHovered, setDockHovered] = useState<number | null>(null);
  const [magnetPos, setMagnetPos] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [tiltedRot, setTiltedRot] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [stepperStep, setStepperStep] = useState<number>(1);
  const [pillNavTab, setPillNavTab] = useState<string>('overview');
  const [isMarqueePaused, setIsMarqueePaused] = useState<boolean>(false);
  const [gradientSpeed, setGradientSpeed] = useState<number>(3);
  const [floatingDockHovered, setFloatingDockHovered] = useState<number | null>(null);
  const [morphDialogOpen, setMorphDialogOpen] = useState<boolean>(false);
  const [activeAnimatedTab, setActiveAnimatedTab] = useState<string>('Spec');
  const [lensZoom, setLensZoom] = useState<number>(2.5);
  const [stackCardsTop, setStackCardsTop] = useState<number>(0);

  const context: StashStateContext = {
    playClick,
    activeSegment,
    setActiveSegment,
    activeViewport,
    setActiveViewport,
    splitPos,
    setSplitPos,
    spotlightPos,
    setSpotlightPos,
    isSpotlightHovered,
    setIsSpotlightHovered,
    paletteQuery,
    setPaletteQuery,
    switchEnabled,
    setSwitchEnabled,
    accordionOpen,
    setAccordionOpen,
    selectedTags,
    setSelectedTags,
    dropdownOpen,
    setDropdownOpen,
    islandState,
    setIslandState,
    counterVal,
    setCounterVal,
    selectedColorToken,
    setSelectedColorToken,
    diffView,
    setDiffView,
    gaugeVal,
    setGaugeVal,
    pricingInterval,
    setPricingInterval,
    passwordInput,
    setPasswordInput,
    timerCount,
    setTimerCount,
    timerRunning,
    setTimerRunning,
    drawerOpen,
    setDrawerOpen,
    confirmOpen,
    setConfirmOpen,
    cardSwapIndex,
    setCardSwapIndex,
    trueFocusIndex,
    setTrueFocusIndex,
    folderOpen,
    setFolderOpen,
    scrambleKey,
    setScrambleKey,
    dockHovered,
    setDockHovered,
    magnetPos,
    setMagnetPos,
    tiltedRot,
    setTiltedRot,
    stepperStep,
    setStepperStep,
    pillNavTab,
    setPillNavTab,
    isMarqueePaused,
    setIsMarqueePaused,
    gradientSpeed,
    setGradientSpeed,
    floatingDockHovered,
    setFloatingDockHovered,
    morphDialogOpen,
    setMorphDialogOpen,
    activeAnimatedTab,
    setActiveAnimatedTab,
    lensZoom,
    setLensZoom,
    stackCardsTop,
    setStackCardsTop
  };

  return (
    <StudioCatalog
      items={buildStashComponents(context)}
      renderDetail={(entry) => <ExperimentDetail key={entry.id} entry={entry} />}
    />
  );
}
