'use client';

import React from 'react';
import type { LessonTile } from '@/types/curriculum';
import {
  AccordionTileView,
  ChecklistTileView,
  DataTableTileView,
  FlashcardsTileView,
  ImageTileView,
  MediaPlayerTileView,
  RichTextTileView,
  StaircaseListTileView,
  TabsTileView,
} from './ContentTiles';
import { HeroBannerTileView } from './HeroBannerTileView';
import {
  MatchingPairsTileView,
  McqQuestionTileView,
  ReflectionRecallTileView,
  ShortAnswerTileView,
  SortingBucketsTileView,
  type TileAttemptHandler,
} from './InteractiveTiles';
import {
  CodeViewTileView,
  PredictOutputTileView,
  SpotBugTileView,
} from './CodingTiles';
import { CodeLabTileView } from './CodeLabTileView';
import {
  InteractiveSimTileView,
  OrderFlowBuilderTileView,
} from './FlowAndSimTiles';
import { WorkedExampleTileView } from './WorkedExampleTileView';

export interface LessonTileRendererProps {
  tile: LessonTile;
  courseId: string;
  lessonId: string;
  onAttempt?: TileAttemptHandler;
}

/**
 * Dispatches all 21 Mindsmith Orchid LessonTile types cleanly.
 */
export function LessonTileRenderer({
  tile,
  courseId,
  lessonId,
  onAttempt,
}: LessonTileRendererProps) {
  switch (tile.type) {
    case 'heroBanner':
      return <HeroBannerTileView data={tile.data} />;
    case 'richText':
      return <RichTextTileView data={tile.data} />;
    case 'imageTile':
      return <ImageTileView data={tile.data} />;
    case 'mediaPlayer':
      return <MediaPlayerTileView data={tile.data} />;
    case 'dataTable':
      return <DataTableTileView data={tile.data} />;
    case 'accordion':
      return <AccordionTileView data={tile.data} />;
    case 'tabs':
      return <TabsTileView data={tile.data} />;
    case 'staircaseList':
      return <StaircaseListTileView data={tile.data} />;
    case 'checklist':
      return <ChecklistTileView data={tile.data} />;
    case 'flashcards':
      return <FlashcardsTileView data={tile.data} />;
    case 'sortingBuckets':
      return (
        <SortingBucketsTileView
          tileId={tile.id}
          data={tile.data}
          onAttempt={onAttempt}
        />
      );
    case 'matchingPairs':
      return (
        <MatchingPairsTileView
          tileId={tile.id}
          data={tile.data}
          onAttempt={onAttempt}
        />
      );
    case 'mcqQuestion':
      return (
        <McqQuestionTileView
          tileId={tile.id}
          data={tile.data}
          onAttempt={onAttempt}
        />
      );
    case 'shortAnswer':
      return (
        <ShortAnswerTileView
          tileId={tile.id}
          courseId={courseId}
          lessonId={lessonId}
          data={tile.data}
          onAttempt={onAttempt}
        />
      );
    case 'reflectionRecall':
      return <ReflectionRecallTileView data={tile.data} />;
    case 'codeView':
      return <CodeViewTileView tileId={tile.id} data={tile.data} />;
    case 'workedExample':
      return <WorkedExampleTileView data={tile.data} />;
    case 'predictOutput':
      return (
        <PredictOutputTileView
          tileId={tile.id}
          data={tile.data}
          onAttempt={onAttempt}
        />
      );
    case 'spotBug':
      return (
        <SpotBugTileView
          tileId={tile.id}
          data={tile.data}
          onAttempt={onAttempt}
        />
      );
    case 'codeLab':
      return (
        <CodeLabTileView
          tileId={tile.id}
          data={tile.data}
          onAttempt={onAttempt}
        />
      );
    case 'orderFlowBuilder':
      return (
        <OrderFlowBuilderTileView
          tileId={tile.id}
          data={tile.data}
          onAttempt={onAttempt}
        />
      );
    case 'interactiveSim':
      return (
        <InteractiveSimTileView
          tileId={tile.id}
          data={tile.data}
          onAttempt={onAttempt}
        />
      );
  }
}
