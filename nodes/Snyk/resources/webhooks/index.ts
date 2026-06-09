import type { INodeProperties } from 'n8n-workflow';

export const webhooksDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Webhooks"
					]
				}
			},
			"options": [
				{
					"name": "List Webhooks",
					"value": "List Webhooks",
					"action": "List webhooks",
					"description": "List webhooks",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/org/{{$parameter[\"orgId\"]}}/webhooks"
						}
					}
				},
				{
					"name": "Create A Webhook",
					"value": "Create A Webhook",
					"action": "Create a webhook",
					"description": "Create a webhook",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/org/{{$parameter[\"orgId\"]}}/webhooks"
						}
					}
				},
				{
					"name": "Delete A Webhook",
					"value": "Delete A Webhook",
					"action": "Delete a webhook",
					"description": "Delete a webhook",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/org/{{$parameter[\"orgId\"]}}/webhooks/{{$parameter[\"webhookId\"]}}"
						}
					}
				},
				{
					"name": "Retrieve A Webhook",
					"value": "Retrieve A Webhook",
					"action": "Retrieve a webhook",
					"description": "Retrieve a webhook",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/org/{{$parameter[\"orgId\"]}}/webhooks/{{$parameter[\"webhookId\"]}}"
						}
					}
				},
				{
					"name": "Ping A Webhook",
					"value": "Ping A Webhook",
					"action": "Ping a webhook",
					"description": "Ping a webhook",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/org/{{$parameter[\"orgId\"]}}/webhooks/{{$parameter[\"webhookId\"]}}/ping"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /org/{orgId}/webhooks",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Webhooks"
					],
					"operation": [
						"List Webhooks"
					]
				}
			}
		},
		{
			"displayName": "Org ID",
			"name": "orgId",
			"required": true,
			"description": "The organization ID to list projects for. The `API_KEY` must have access to this organization.",
			"default": "4a18d42f-0706-4ad0-b127-24078731fbed",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Webhooks"
					],
					"operation": [
						"List Webhooks"
					]
				}
			}
		},
		{
			"displayName": "POST /org/{orgId}/webhooks",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Webhooks"
					],
					"operation": [
						"Create A Webhook"
					]
				}
			}
		},
		{
			"displayName": "Org ID",
			"name": "orgId",
			"required": true,
			"description": "The organization ID to list projects for. The `API_KEY` must have access to this organization.",
			"default": "4a18d42f-0706-4ad0-b127-24078731fbed",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Webhooks"
					],
					"operation": [
						"Create A Webhook"
					]
				}
			}
		},
		{
			"displayName": "Secret",
			"name": "secret",
			"type": "string",
			"default": "",
			"description": "This is a password you create, that Snyk uses to sign our transports to you, so you be sure the notification is authentic. Your `secret` should: Be a random string with high entropy; Not be used for anything else; Only known to Snyk and your webhook transport consuming code;",
			"routing": {
				"send": {
					"property": "secret",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Webhooks"
					],
					"operation": [
						"Create A Webhook"
					]
				}
			}
		},
		{
			"displayName": "URL",
			"name": "url",
			"type": "string",
			"default": "",
			"description": "Webhooks can only be configured for URLs using the `https` protocol. `http` is not allowed.",
			"routing": {
				"send": {
					"property": "url",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Webhooks"
					],
					"operation": [
						"Create A Webhook"
					]
				}
			}
		},
		{
			"displayName": "DELETE /org/{orgId}/webhooks/{webhookId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Webhooks"
					],
					"operation": [
						"Delete A Webhook"
					]
				}
			}
		},
		{
			"displayName": "Org ID",
			"name": "orgId",
			"required": true,
			"description": "Automatically added",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Webhooks"
					],
					"operation": [
						"Delete A Webhook"
					]
				}
			}
		},
		{
			"displayName": "Webhook ID",
			"name": "webhookId",
			"required": true,
			"description": "Automatically added",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Webhooks"
					],
					"operation": [
						"Delete A Webhook"
					]
				}
			}
		},
		{
			"displayName": "GET /org/{orgId}/webhooks/{webhookId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Webhooks"
					],
					"operation": [
						"Retrieve A Webhook"
					]
				}
			}
		},
		{
			"displayName": "Org ID",
			"name": "orgId",
			"required": true,
			"description": "The organization ID the project belongs to. The `API_KEY` must have access to this organization.",
			"default": "4a18d42f-0706-4ad0-b127-24078731fbed",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Webhooks"
					],
					"operation": [
						"Retrieve A Webhook"
					]
				}
			}
		},
		{
			"displayName": "Webhook ID",
			"name": "webhookId",
			"required": true,
			"description": "The webhook ID.",
			"default": "463c1ee5-31bc-428c-b451-b79a3270db08",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Webhooks"
					],
					"operation": [
						"Retrieve A Webhook"
					]
				}
			}
		},
		{
			"displayName": "POST /org/{orgId}/webhooks/{webhookId}/ping",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Webhooks"
					],
					"operation": [
						"Ping A Webhook"
					]
				}
			}
		},
		{
			"displayName": "Org ID",
			"name": "orgId",
			"required": true,
			"description": "The organization ID the project belongs to. The `API_KEY` must have access to this organization.",
			"default": "4a18d42f-0706-4ad0-b127-24078731fbed",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Webhooks"
					],
					"operation": [
						"Ping A Webhook"
					]
				}
			}
		},
		{
			"displayName": "Webhook ID",
			"name": "webhookId",
			"required": true,
			"description": "The webhook ID.",
			"default": "463c1ee5-31bc-428c-b451-b79a3270db08",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Webhooks"
					],
					"operation": [
						"Ping A Webhook"
					]
				}
			}
		},
];
