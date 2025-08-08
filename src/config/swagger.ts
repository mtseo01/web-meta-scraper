import swaggerJsdoc from 'swagger-jsdoc';

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'SEO Scraper API',
      version: '1.0.0',
      description: '웹페이지 메타데이터를 스크래핑하는 API입니다.',
      contact: {
        name: 'API Support',
        email: 'support@example.com',
      },
    },
    servers: [
      {
        url:
          process.env.NODE_ENV === 'production'
            ? 'https://your-domain.com'
            : 'http://localhost:3000',
        description:
          process.env.NODE_ENV === 'production' ? 'Production' : 'Development',
      },
    ],
    components: {
      schemas: {
        MetaData: {
          type: 'object',
          properties: {
            url: {
              type: 'string',
              format: 'uri',
              description: '스크래핑한 URL',
            },
            title: {
              type: 'string',
              description: '페이지 제목',
              nullable: true,
            },
            description: {
              type: 'string',
              description: '페이지 설명',
              nullable: true,
            },
            image: {
              type: 'string',
              format: 'uri',
              description: 'OG 이미지 URL',
              nullable: true,
            },
            siteName: {
              type: 'string',
              description: '사이트 이름',
              nullable: true,
            },
            favicon: {
              type: 'string',
              format: 'uri',
              description: '파비콘 URL',
              nullable: true,
            },
          },
        },
        ScrapeRequest: {
          type: 'object',
          required: ['url'],
          properties: {
            url: {
              type: 'string',
              format: 'uri',
              description: '스크래핑할 URL',
              example: 'https://github.com',
            },
          },
        },
        ScrapeResponse: {
          type: 'object',
          properties: {
            success: {
              type: 'boolean',
              description: '성공 여부',
            },
            data: {
              $ref: '#/components/schemas/MetaData',
            },
            scrapedAt: {
              type: 'string',
              format: 'date-time',
              description: '스크래핑 시간',
            },
          },
        },
        ErrorResponse: {
          type: 'object',
          properties: {
            success: {
              type: 'boolean',
              example: false,
            },
            error: {
              type: 'string',
              description: '에러 메시지',
            },
            details: {
              type: 'array',
              items: {
                type: 'object',
                properties: {
                  field: {
                    type: 'string',
                  },
                  message: {
                    type: 'string',
                  },
                },
              },
              description: '상세 에러 정보 (검증 오류시)',
            },
          },
        },
        HealthResponse: {
          type: 'object',
          properties: {
            status: {
              type: 'string',
              example: 'OK',
            },
            timestamp: {
              type: 'string',
              format: 'date-time',
            },
          },
        },
      },
    },
  },
  apis: ['./src/routes/*.ts'], // 라우트 파일들을 스캔
};

export const specs = swaggerJsdoc(options);
