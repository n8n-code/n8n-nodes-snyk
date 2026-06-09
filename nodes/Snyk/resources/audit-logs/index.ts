import type { INodeProperties } from 'n8n-workflow';

export const auditLogsDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Audit Logs"
					]
				}
			},
			"options": [
				{
					"name": "Get Group Level Audit Logs",
					"value": "Get Group Level Audit Logs",
					"action": "Get group level audit logs",
					"description": "Get group level audit logs",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/group/{{$parameter[\"groupId\"]}}/audit"
						}
					}
				},
				{
					"name": "Get Organization Level Audit Logs",
					"value": "Get Organization Level Audit Logs",
					"action": "Get organization level audit logs",
					"description": "Get organization level audit logs",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/org/{{$parameter[\"orgId\"]}}/audit"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "POST /group/{groupId}/audit",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Audit Logs"
					],
					"operation": [
						"Get Group Level Audit Logs"
					]
				}
			}
		},
		{
			"displayName": "Group ID",
			"name": "groupId",
			"required": true,
			"description": "The group ID. The `API_KEY` must have access to this group.",
			"default": "4a18d42f-0706-4ad0-b127-24078731fbea",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Audit Logs"
					],
					"operation": [
						"Get Group Level Audit Logs"
					]
				}
			}
		},
		{
			"displayName": "From",
			"name": "from",
			"description": "The date you wish to fetch results from, in the format YYYY-MM-DD. Default is 3 months ago. Please note that logs are only available for past 3 months.",
			"default": "2019-07-01",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "from",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Audit Logs"
					],
					"operation": [
						"Get Group Level Audit Logs"
					]
				}
			}
		},
		{
			"displayName": "To",
			"name": "to",
			"description": "The date you wish to fetch results until, in the format YYYY-MM-DD. Default is today. Please note that logs are only available for past 3 months.",
			"default": "2019-07-07",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "to",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Audit Logs"
					],
					"operation": [
						"Get Group Level Audit Logs"
					]
				}
			}
		},
		{
			"displayName": "Page",
			"name": "page",
			"description": "The page of results to request. Audit logs are returned in page sizes of 100",
			"default": "1",
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "page",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Audit Logs"
					],
					"operation": [
						"Get Group Level Audit Logs"
					]
				}
			}
		},
		{
			"displayName": "Sort Order",
			"name": "sortOrder",
			"description": "The sort order of the returned audit logs by date. Values: `ASC`, `DESC`. Default: `DESC`.",
			"default": "ASC",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "sortOrder",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Audit Logs"
					],
					"operation": [
						"Get Group Level Audit Logs"
					]
				}
			}
		},
		{
			"displayName": "Filters",
			"name": "filters",
			"type": "json",
			"default": "{}",
			"routing": {
				"send": {
					"property": "filters",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Audit Logs"
					],
					"operation": [
						"Get Group Level Audit Logs"
					]
				}
			}
		},
		{
			"displayName": "POST /org/{orgId}/audit",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Audit Logs"
					],
					"operation": [
						"Get Organization Level Audit Logs"
					]
				}
			}
		},
		{
			"displayName": "Org ID",
			"name": "orgId",
			"required": true,
			"description": "The organization ID. The `API_KEY` must have access to this organization.",
			"default": "4a18d42f-0706-4ad0-b127-24078731fbea",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Audit Logs"
					],
					"operation": [
						"Get Organization Level Audit Logs"
					]
				}
			}
		},
		{
			"displayName": "From",
			"name": "from",
			"description": "The date you wish to fetch results from, in the format YYYY-MM-DD. Default is 3 months ago. Please note that logs are only available for past 3 months.",
			"default": "2019-07-01",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "from",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Audit Logs"
					],
					"operation": [
						"Get Organization Level Audit Logs"
					]
				}
			}
		},
		{
			"displayName": "To",
			"name": "to",
			"description": "The date you wish to fetch results until, in the format YYYY-MM-DD. Default is today. Please note that logs are only available for past 3 months.",
			"default": "2019-07-07",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "to",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Audit Logs"
					],
					"operation": [
						"Get Organization Level Audit Logs"
					]
				}
			}
		},
		{
			"displayName": "Page",
			"name": "page",
			"description": "The page of results to request. Audit logs are returned in page sizes of 100.",
			"default": "1",
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "page",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Audit Logs"
					],
					"operation": [
						"Get Organization Level Audit Logs"
					]
				}
			}
		},
		{
			"displayName": "Sort Order",
			"name": "sortOrder",
			"description": "The sort order of the returned audit logs by date. Values: `ASC`, `DESC`. Default: `DESC`.",
			"default": "ASC",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "sortOrder",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Audit Logs"
					],
					"operation": [
						"Get Organization Level Audit Logs"
					]
				}
			}
		},
		{
			"displayName": "Filters",
			"name": "filters",
			"type": "json",
			"default": "{}",
			"routing": {
				"send": {
					"property": "filters",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Audit Logs"
					],
					"operation": [
						"Get Organization Level Audit Logs"
					]
				}
			}
		},
];
