import {pageTypes} from './pages'
import {boardPage} from './boardPage'
import {mediaGallery} from './mediaGallery'
import {eventGallery} from './eventGallery'
import {homePage} from './homePage'
import {program} from './program'
import {siteStats} from './siteStats'
import {story} from './story'

export const schemaTypes = [
  homePage,
  ...pageTypes,
  boardPage,
  mediaGallery,
  program,
  eventGallery,
  story,
  siteStats,
]
