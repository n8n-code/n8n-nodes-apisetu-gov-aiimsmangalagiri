import type {
        IAuthenticateGeneric,
        Icon,
        ICredentialType,
        INodeProperties,
} from 'n8n-workflow';

export class ApisetuGovAiimsmangalagiriApi implements ICredentialType {
        name = 'N8nDevApisetuGovAiimsmangalagiriApi';

        displayName = 'Apisetu Gov Aiimsmangalagiri API';

        icon: Icon = { light: 'file:../nodes/ApisetuGovAiimsmangalagiri/apisetu-gov-aiimsmangalagiri.svg', dark: 'file:../nodes/ApisetuGovAiimsmangalagiri/apisetu-gov-aiimsmangalagiri.dark.svg' };

        documentationUrl = '';

        properties: INodeProperties[] = [
          {
                        displayName: 'Base URL',
                        name: 'url',
                        type: 'string',
                        default: 'https://apisetu.gov.in/aiimsmangalagiri/v3',
                        required: true,
                        placeholder: 'https://apisetu.gov.in/aiimsmangalagiri/v3',
                        description: 'The base URL of your Apisetu Gov Aiimsmangalagiri API server',
                },
                {
                        displayName: 'API Key',
                        name: 'apiKey',
                        type: 'string',
                        typeOptions: { password: true },
                        default: '',
                        required: false,
                },
        
        ];

  authenticate: IAuthenticateGeneric = {
                type: 'generic',
                properties: {
                        headers: {
                                'X-APISETU-APIKEY': '={{$credentials.apiKey}}',
                        },
                },
        };


}
