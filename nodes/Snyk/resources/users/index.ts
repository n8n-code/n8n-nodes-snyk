import type { INodeProperties } from 'n8n-workflow';

export const usersDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					]
				}
			},
			"options": [
				{
					"name": "Get My Details",
					"value": "Get My Details",
					"action": "Get My Details",
					"description": "Get My Details",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/user/me"
						}
					}
				},
				{
					"name": "Get Organization Notification Settings",
					"value": "Get Organization Notification Settings",
					"action": "Get organization notification settings",
					"description": "Get organization notification settings",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/user/me/notification-settings/org/{{$parameter[\"orgId\"]}}"
						}
					}
				},
				{
					"name": "Modify Organization Notification Settings",
					"value": "Modify Organization Notification Settings",
					"action": "Modify organization notification settings",
					"description": "Modify organization notification settings",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/user/me/notification-settings/org/{{$parameter[\"orgId\"]}}"
						}
					}
				},
				{
					"name": "Get Project Notification Settings",
					"value": "Get Project Notification Settings",
					"action": "Get project notification settings",
					"description": "Get project notification settings",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/user/me/notification-settings/org/{{$parameter[\"orgId\"]}}/project/{{$parameter[\"projectId\"]}}"
						}
					}
				},
				{
					"name": "Modify Project Notification Settings",
					"value": "Modify Project Notification Settings",
					"action": "Modify project notification settings",
					"description": "Modify project notification settings",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/user/me/notification-settings/org/{{$parameter[\"orgId\"]}}/project/{{$parameter[\"projectId\"]}}"
						}
					}
				},
				{
					"name": "Get User Details",
					"value": "Get User Details",
					"action": "Get User Details",
					"description": "Get User Details",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/user/{{$parameter[\"userId\"]}}"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /user/me",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"Get My Details"
					]
				}
			}
		},
		{
			"displayName": "GET /user/me/notification-settings/org/{orgId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"Get Organization Notification Settings"
					]
				}
			}
		},
		{
			"displayName": "Org ID",
			"name": "orgId",
			"required": true,
			"description": "The organization ID. The `API_KEY` must have access to this organization.",
			"default": "4a18d42f-0706-4ad0-b127-24078731fbed",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"Get Organization Notification Settings"
					]
				}
			}
		},
		{
			"displayName": "PUT /user/me/notification-settings/org/{orgId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"Modify Organization Notification Settings"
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
						"Users"
					],
					"operation": [
						"Modify Organization Notification Settings"
					]
				}
			}
		},
		{
			"displayName": "New Issues Remediations",
			"name": "new-issues-remediations",
			"type": "json",
			"default": "{}",
			"routing": {
				"send": {
					"property": "new-issues-remediations",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"Modify Organization Notification Settings"
					]
				}
			}
		},
		{
			"displayName": "Project Imported",
			"name": "project-imported",
			"type": "json",
			"default": "{}",
			"routing": {
				"send": {
					"property": "project-imported",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"Modify Organization Notification Settings"
					]
				}
			}
		},
		{
			"displayName": "Test Limit",
			"name": "test-limit",
			"type": "json",
			"default": "{}",
			"routing": {
				"send": {
					"property": "test-limit",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"Modify Organization Notification Settings"
					]
				}
			}
		},
		{
			"displayName": "Weekly Report",
			"name": "weekly-report",
			"type": "json",
			"default": "{}",
			"routing": {
				"send": {
					"property": "weekly-report",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"Modify Organization Notification Settings"
					]
				}
			}
		},
		{
			"displayName": "GET /user/me/notification-settings/org/{orgId}/project/{projectId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"Get Project Notification Settings"
					]
				}
			}
		},
		{
			"displayName": "Org ID",
			"name": "orgId",
			"required": true,
			"description": "The organization ID. The `API_KEY` must have access to this organization.",
			"default": "4a18d42f-0706-4ad0-b127-24078731fbed",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"Get Project Notification Settings"
					]
				}
			}
		},
		{
			"displayName": "Project ID",
			"name": "projectId",
			"required": true,
			"description": "The project ID to return notification settings for.",
			"default": "6d5813be-7e6d-4ab8-80c2-1e3e2a454545",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"Get Project Notification Settings"
					]
				}
			}
		},
		{
			"displayName": "PUT /user/me/notification-settings/org/{orgId}/project/{projectId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"Modify Project Notification Settings"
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
						"Users"
					],
					"operation": [
						"Modify Project Notification Settings"
					]
				}
			}
		},
		{
			"displayName": "Project ID",
			"name": "projectId",
			"required": true,
			"description": "Automatically added",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"Modify Project Notification Settings"
					]
				}
			}
		},
		{
			"displayName": "New Issues Remediations",
			"name": "new-issues-remediations",
			"type": "json",
			"default": "{}",
			"routing": {
				"send": {
					"property": "new-issues-remediations",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"Modify Project Notification Settings"
					]
				}
			}
		},
		{
			"displayName": "GET /user/{userId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"Get User Details"
					]
				}
			}
		},
		{
			"displayName": "User ID",
			"name": "userId",
			"required": true,
			"description": "The users ID. The `API_KEY` must have admin access to at least one group or organization where the requested user is a member and must have the `api` entitlement on their preferred organization.",
			"default": "4a18d42f-0706-4ad0-b127-24078731fbed",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"Get User Details"
					]
				}
			}
		},
];
