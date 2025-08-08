import { Router } from 'express';
import { scrapeUrl } from '../controllers/scraping-controller';

const router = Router();

/**
 * @swagger
 * /api/scrape:
 *   post:
 *     summary: 웹페이지 메타데이터 스크래핑
 *     description: 주어진 URL의 메타데이터를 추출합니다 (제목, 설명, 이미지 등)
 *     tags: [Scraping]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/ScrapeRequest'
 *           examples:
 *             github:
 *               summary: GitHub 스크래핑
 *               value:
 *                 url: "https://github.com"
 *             korean_site:
 *               summary: 한국 사이트 스크래핑
 *               value:
 *                 url: "https://키우소.com/market/national"
 *     responses:
 *       200:
 *         description: 스크래핑 성공
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ScrapeResponse'
 *             examples:
 *               success:
 *                 summary: 성공 응답
 *                 value:
 *                   success: true
 *                   data:
 *                     url: "https://github.com"
 *                     title: "GitHub: Let's build from here"
 *                     description: "GitHub is where over 100 million developers shape the future of software, together."
 *                     image: "https://github.githubassets.com/assets/campaign-social-031d6161fa24.png"
 *                     siteName: "GitHub"
 *                     favicon: "https://github.com/favicon.ico"
 *                   scrapedAt: "2024-01-15T10:30:00.000Z"
 *       400:
 *         description: 잘못된 요청 (유효하지 않은 URL 등)
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *             examples:
 *               invalid_url:
 *                 summary: 유효하지 않은 URL
 *                 value:
 *                   success: false
 *                   error: "입력 데이터가 올바르지 않습니다"
 *                   details:
 *                     - field: "url"
 *                       message: "유효한 URL을 입력해주세요"
 *       500:
 *         description: 서버 에러 (네트워크 오류, 스크래핑 실패 등)
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *             examples:
 *               scrape_failed:
 *                 summary: 스크래핑 실패
 *                 value:
 *                   success: false
 *                   error: "URL 스크래핑에 실패했습니다"
 */
router.post('/', scrapeUrl);

export default router;
