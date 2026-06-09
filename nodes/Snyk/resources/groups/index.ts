import type { INodeProperties } from 'n8n-workflow';

export const groupsDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Groups"
					]
				}
			},
			"options": [
				{
					"name": "List All Members In A Group",
					"value": "List All Members In A Group",
					"action": "List all members in a group",
					"description": "List all members in a group",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/group/{{$parameter[\"groupId\"]}}/members"
						}
					}
				},
				{
					"name": "Add A Member To An Organization Within A Group",
					"value": "Add A Member To An Organization Within A Group",
					"action": "Add a member to an organization within a group",
					"description": "Add a member to an organization within a group",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/group/{{$parameter[\"groupId\"]}}/org/{{$parameter[\"orgId\"]}}/members"
						}
					}
				},
				{
					"name": "List All Organizations In A Group",
					"value": "List All Organizations In A Group",
					"action": "List all organizations in a group",
					"description": "List all organizations in a group",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/group/{{$parameter[\"groupId\"]}}/orgs"
						}
					}
				},
				{
					"name": "List All Roles In A Group",
					"value": "List All Roles In A Group",
					"action": "List all roles in a group",
					"description": "List all roles in a group",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/group/{{$parameter[\"groupId\"]}}/roles"
						}
					}
				},
				{
					"name": "View Group Settings",
					"value": "View Group Settings",
					"action": "View group settings",
					"description": "View group settings",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/group/{{$parameter[\"groupId\"]}}/settings"
						}
					}
				},
				{
					"name": "Update Group Settings",
					"value": "Update Group Settings",
					"action": "Update group settings",
					"description": "Update group settings",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/group/{{$parameter[\"groupId\"]}}/settings"
						}
					}
				},
				{
					"name": "List All Tags In A Group",
					"value": "List All Tags In A Group",
					"action": "List all tags in a group",
					"description": "List all tags in a group",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/group/{{$parameter[\"groupId\"]}}/tags"
						}
					}
				},
				{
					"name": "Delete Tag From Group",
					"value": "Delete Tag From Group",
					"action": "Delete tag from group",
					"description": "Delete tag from group",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/group/{{$parameter[\"groupId\"]}}/tags/delete"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /group/{groupId}/members",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Groups"
					],
					"operation": [
						"List All Members In A Group"
					]
				}
			}
		},
		{
			"displayName": "Group ID",
			"name": "groupId",
			"required": true,
			"description": "The group ID. The `API_KEY` must have access admin to this group.",
			"default": "4a18d42f-0706-4ad0-b127-24078731fbed",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Groups"
					],
					"operation": [
						"List All Members In A Group"
					]
				}
			}
		},
		{
			"displayName": "POST /group/{groupId}/org/{orgId}/members",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Groups"
					],
					"operation": [
						"Add A Member To An Organization Within A Group"
					]
				}
			}
		},
		{
			"displayName": "Group ID",
			"name": "groupId",
			"required": true,
			"description": "The group ID. The `API_KEY` must have access admin to this group.",
			"default": "4a18d42f-0706-4ad0-b127-24078731fbed",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Groups"
					],
					"operation": [
						"Add A Member To An Organization Within A Group"
					]
				}
			}
		},
		{
			"displayName": "Org ID",
			"name": "orgId",
			"required": true,
			"description": "The organization ID we want to add the member to. The `API_KEY` must have access to this organization.",
			"default": "4a18d42f-0706-4ad0-b127-24078731fbed",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Groups"
					],
					"operation": [
						"Add A Member To An Organization Within A Group"
					]
				}
			}
		},
		{
			"displayName": "Role",
			"name": "role",
			"type": "string",
			"default": "",
			"description": "The role of the user, \"admin\" or \"collaborator\".",
			"routing": {
				"send": {
					"property": "role",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Groups"
					],
					"operation": [
						"Add A Member To An Organization Within A Group"
					]
				}
			}
		},
		{
			"displayName": "User ID",
			"name": "userId",
			"type": "string",
			"default": "",
			"description": "The id of the user.",
			"routing": {
				"send": {
					"property": "userId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Groups"
					],
					"operation": [
						"Add A Member To An Organization Within A Group"
					]
				}
			}
		},
		{
			"displayName": "GET /group/{groupId}/orgs",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Groups"
					],
					"operation": [
						"List All Organizations In A Group"
					]
				}
			}
		},
		{
			"displayName": "Group ID",
			"name": "groupId",
			"required": true,
			"description": "The group ID. The `API_KEY` must have READ access to this group and LIST organizations access in this group.",
			"default": "a060a49f-636e-480f-9e14-38e773b2a97f",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Groups"
					],
					"operation": [
						"List All Organizations In A Group"
					]
				}
			}
		},
		{
			"displayName": "Per Page",
			"name": "perPage",
			"description": "The number of results to return (maximum is 100).",
			"default": "100",
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "perPage",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Groups"
					],
					"operation": [
						"List All Organizations In A Group"
					]
				}
			}
		},
		{
			"displayName": "Page",
			"name": "page",
			"description": "For pagination - offset (from which to start returning results).",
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
						"Groups"
					],
					"operation": [
						"List All Organizations In A Group"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"description": "Only organizations that have a name that **starts with** this value (case insensitive) will be returned.",
			"default": "my",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "name",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Groups"
					],
					"operation": [
						"List All Organizations In A Group"
					]
				}
			}
		},
		{
			"displayName": "GET /group/{groupId}/roles",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Groups"
					],
					"operation": [
						"List All Roles In A Group"
					]
				}
			}
		},
		{
			"displayName": "Group ID",
			"name": "groupId",
			"required": true,
			"description": "The group ID. The `API_KEY` must have READ access to this group.",
			"default": "a060a49f-636e-480f-9e14-38e773b2a97f",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Groups"
					],
					"operation": [
						"List All Roles In A Group"
					]
				}
			}
		},
		{
			"displayName": "GET /group/{groupId}/settings",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Groups"
					],
					"operation": [
						"View Group Settings"
					]
				}
			}
		},
		{
			"displayName": "Group ID",
			"name": "groupId",
			"required": true,
			"description": "The group ID. The `API_KEY` must have admin access to this group.",
			"default": "b61bc07c-27c6-42b3-8b04-0f228ed31a67",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Groups"
					],
					"operation": [
						"View Group Settings"
					]
				}
			}
		},
		{
			"displayName": "PUT /group/{groupId}/settings",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Groups"
					],
					"operation": [
						"Update Group Settings"
					]
				}
			}
		},
		{
			"displayName": "Group ID",
			"name": "groupId",
			"required": true,
			"description": "Automatically added",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Groups"
					],
					"operation": [
						"Update Group Settings"
					]
				}
			}
		},
		{
			"displayName": "GET /group/{groupId}/tags",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Groups"
					],
					"operation": [
						"List All Tags In A Group"
					]
				}
			}
		},
		{
			"displayName": "Group ID",
			"name": "groupId",
			"required": true,
			"description": "The group ID. The `API_KEY` must have access admin to this group.",
			"default": "4a18d42f-0706-4ad0-b127-24078731fbed",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Groups"
					],
					"operation": [
						"List All Tags In A Group"
					]
				}
			}
		},
		{
			"displayName": "Per Page",
			"name": "perPage",
			"description": "The number of results to return (the default is 1000).",
			"default": "10",
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "perPage",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Groups"
					],
					"operation": [
						"List All Tags In A Group"
					]
				}
			}
		},
		{
			"displayName": "Page",
			"name": "page",
			"description": "The offset from which to start returning results from.",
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
						"Groups"
					],
					"operation": [
						"List All Tags In A Group"
					]
				}
			}
		},
		{
			"displayName": "POST /group/{groupId}/tags/delete",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Groups"
					],
					"operation": [
						"Delete Tag From Group"
					]
				}
			}
		},
		{
			"displayName": "Group ID",
			"name": "groupId",
			"required": true,
			"description": "The group ID. The `API_KEY` must have access admin to this group.",
			"default": "4a18d42f-0706-4ad0-b127-24078731fbed",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Groups"
					],
					"operation": [
						"Delete Tag From Group"
					]
				}
			}
		},
		{
			"displayName": "Force",
			"name": "force",
			"type": "boolean",
			"default": true,
			"description": "force delete tag that has entities (default is `false`).",
			"routing": {
				"send": {
					"property": "force",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Groups"
					],
					"operation": [
						"Delete Tag From Group"
					]
				}
			}
		},
		{
			"displayName": "Key",
			"name": "key",
			"type": "string",
			"default": "",
			"description": "Valid tag key.",
			"routing": {
				"send": {
					"property": "key",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Groups"
					],
					"operation": [
						"Delete Tag From Group"
					]
				}
			}
		},
		{
			"displayName": "Value",
			"name": "value",
			"type": "string",
			"default": "",
			"description": "Valid tag value.",
			"routing": {
				"send": {
					"property": "value",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Groups"
					],
					"operation": [
						"Delete Tag From Group"
					]
				}
			}
		},
];
