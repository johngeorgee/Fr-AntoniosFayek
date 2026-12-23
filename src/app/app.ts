import { Component } from '@angular/core';
import {
  MEMORIAL_COLLAGE_PHOTOS,
  MemorialCollagePhoto,
  UPCOMING_SECTIONS,
  UpcomingSection,
} from './data/memorial-photos';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly photos: readonly MemorialCollagePhoto[] = MEMORIAL_COLLAGE_PHOTOS;
  protected readonly upcomingSections: readonly UpcomingSection[] = UPCOMING_SECTIONS;

  protected photoStyle(photo: MemorialCollagePhoto): Record<string, string | number> {
    const { layout } = photo;
    const style: Record<string, string | number> = {
      width: layout.width,
      aspectRatio: photo.aspectRatio,
      opacity: layout.opacity,
      zIndex: layout.zIndex,
      transform: `rotate(${layout.rotate})`,
    };

    if (layout.top !== undefined) style['top'] = layout.top;
    if (layout.bottom !== undefined) style['bottom'] = layout.bottom;
    if (layout.left !== undefined) style['left'] = layout.left;
    if (layout.right !== undefined) style['right'] = layout.right;

    return style;
  }

  protected imageStyle(photo: MemorialCollagePhoto): Record<string, string> {
    const { layout } = photo;
    const filters = [`sepia(${layout.sepia})`, 'contrast(0.96)', 'brightness(1.02)'];
    if (layout.blur) {
      filters.push(`blur(${layout.blur})`);
    }

    return {
      objectPosition: layout.objectPosition,
      filter: filters.join(' '),
      mixBlendMode: layout.mixBlendMode ?? 'normal',
    };
  }
}
