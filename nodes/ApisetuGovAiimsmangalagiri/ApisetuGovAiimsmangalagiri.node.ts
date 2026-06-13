import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';
import { apIsDescription } from './resources/ap-is';

export class ApisetuGovAiimsmangalagiri implements INodeType {
        description: INodeTypeDescription = {
                displayName: 'Apisetu Gov Aiimsmangalagiri',
                name: 'N8nDevApisetuGovAiimsmangalagiri',
                icon: { light: 'file:./apisetu-gov-aiimsmangalagiri.svg', dark: 'file:./apisetu-gov-aiimsmangalagiri.dark.svg' },
                group: ['input'],
                version: 1,
                subtitle: '={{\$parameter["operation"] + ": " + \$parameter["resource"]}}',
                description: 'AIIMS Mangalagiri, established by India\'s Ministry of Health & Family Welfare.',
                defaults: { name: 'Apisetu Gov Aiimsmangalagiri' },
                usableAsTool: true,
                inputs: [NodeConnectionTypes.Main],
                outputs: [NodeConnectionTypes.Main],
                credentials: [
                        {
                                name: 'N8nDevApisetuGovAiimsmangalagiriApi',
                                required: true,
                        },
                ],
                requestDefaults: {
                        baseURL: '={{\$credentials.url}}',
                        headers: {
                                Accept: 'application/json',
                                'Content-Type': 'application/json',
                        },
                },
                properties: [
		{
			"displayName": "Resource",
			"name": "resource",
			"type": "options",
			"noDataExpression": true,
			"options": [
				{
					"name": "AP Is",
					"value": "AP Is",
					"description": ""
				}
			],
			"default": ""
		},
		...apIsDescription
                ],
        };
}
