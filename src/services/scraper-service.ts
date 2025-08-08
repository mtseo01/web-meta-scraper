import axios from 'axios';
import * as cheerio from 'cheerio';
import { MetaData } from '../types';
import { logger } from '../utils/logger';

export class ScraperService {
  private static readonly USER_AGENT =
    'Mozilla/5.0 (compatible; SEO-Scraper/1.0)';
  private static readonly TIMEOUT = 8000; // 8초

  static async scrapeMetaData(url: string): Promise<MetaData> {
    try {
      logger.info(`스크래핑 시작: ${url}`);

      const response = await axios.get(url, {
        headers: {
          'User-Agent': this.USER_AGENT,
        },
        timeout: this.TIMEOUT,
        maxRedirects: 3,
      });

      const $ = cheerio.load(response.data);

      const metaData: MetaData = {
        url,
        title: this.extractTitle($),
        description: this.extractDescription($),
        image: this.extractImage($, url),
        siteName: this.extractSiteName($),
        favicon: this.extractFavicon($, url),
      };

      logger.info(`스크래핑 완료: ${url}`);
      return metaData;
    } catch (error) {
      logger.error(`스크래핑 실패 ${url}:`, error);
      throw new Error(
        `URL 스크래핑 실패: ${
          error instanceof Error ? error.message : '알 수 없는 오류'
        }`
      );
    }
  }

  private static extractTitle($: cheerio.Root): string | undefined {
    return (
      $('meta[property="og:title"]').attr('content') ||
      $('title').text().trim() ||
      $('h1').first().text().trim() ||
      undefined
    );
  }

  private static extractDescription($: cheerio.Root): string | undefined {
    return (
      $('meta[property="og:description"]').attr('content') ||
      $('meta[name="description"]').attr('content') ||
      undefined
    );
  }

  private static extractImage(
    $: cheerio.Root,
    baseUrl: string
  ): string | undefined {
    const imageUrl = $('meta[property="og:image"]').attr('content');

    if (imageUrl && !imageUrl.startsWith('http')) {
      try {
        return new URL(imageUrl, baseUrl).href;
      } catch {
        return undefined;
      }
    }

    return imageUrl;
  }

  private static extractSiteName($: cheerio.Root): string | undefined {
    return $('meta[property="og:site_name"]').attr('content') || undefined;
  }

  private static extractFavicon(
    $: cheerio.Root,
    baseUrl: string
  ): string | undefined {
    const faviconUrl =
      $('link[rel="icon"]').attr('href') ||
      $('link[rel="shortcut icon"]').attr('href') ||
      '/favicon.ico';

    try {
      return new URL(faviconUrl, baseUrl).href;
    } catch {
      return undefined;
    }
  }
}
