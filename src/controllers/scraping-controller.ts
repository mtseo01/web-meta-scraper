import { Request, Response } from 'express';
import { ScraperService } from '../services/scraper-service';
import { logger } from '../utils/logger';

export const scrapeUrl = async (req: Request, res: Response) => {
  try {
    const { url } = req.body;

    if (!url) {
      return res.status(400).json({
        success: false,
        error: 'URL이 필요합니다',
      });
    }

    // URL 유효성 간단 체크
    try {
      new URL(url);
    } catch {
      return res.status(400).json({
        success: false,
        error: '유효하지 않은 URL입니다',
      });
    }

    const metaData = await ScraperService.scrapeMetaData(url);

    res.json({
      success: true,
      data: metaData,
      scrapedAt: new Date().toISOString(),
    });
  } catch (error) {
    logger.error('스크래핑 에러:', error);

    res.status(500).json({
      success: false,
      error: 'URL 스크래핑에 실패했습니다',
    });
  }
};
