import type { INodeProperties } from 'n8n-workflow';

export const organizationsDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Organizations"
					]
				}
			},
			"options": [
				{
					"name": "Create A New Organization",
					"value": "Create A New Organization",
					"action": "Create a new organization",
					"description": "Create a new organization",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/org"
						}
					}
				},
				{
					"name": "Remove Organization",
					"value": "Remove Organization",
					"action": "Remove organization",
					"description": "Remove organization",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/org/{{$parameter[\"orgId\"]}}"
						}
					}
				},
				{
					"name": "Invite Users",
					"value": "Invite Users",
					"action": "Invite users",
					"description": "Invite users",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/org/{{$parameter[\"orgId\"]}}/invite"
						}
					}
				},
				{
					"name": "List Members",
					"value": "List Members",
					"action": "List Members",
					"description": "List Members",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/org/{{$parameter[\"orgId\"]}}/members"
						}
					}
				},
				{
					"name": "Update A Members Role In The Organization",
					"value": "Update A Members Role In The Organization",
					"action": "Update a member's role in the organization",
					"description": "Update a member's role in the organization",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/org/{{$parameter[\"orgId\"]}}/members/update/{{$parameter[\"userId\"]}}"
						}
					}
				},
				{
					"name": "Remove A Member From The Organization",
					"value": "Remove A Member From The Organization",
					"action": "Remove a member from the organization",
					"description": "Remove a member from the organization",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/org/{{$parameter[\"orgId\"]}}/members/{{$parameter[\"userId\"]}}"
						}
					}
				},
				{
					"name": "Update A Member In The Organization",
					"value": "Update A Member In The Organization",
					"action": "Update a member in the organization",
					"description": "Update a member in the organization",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/org/{{$parameter[\"orgId\"]}}/members/{{$parameter[\"userId\"]}}"
						}
					}
				},
				{
					"name": "GET Org Notification Settings",
					"value": "GET Org Notification Settings",
					"action": "Get organization notification settings",
					"description": "Get organization notification settings",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/org/{{$parameter[\"orgId\"]}}/notification-settings"
						}
					}
				},
				{
					"name": "Set Notification Settings",
					"value": "Set Notification Settings",
					"action": "Set notification settings",
					"description": "Set notification settings",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/org/{{$parameter[\"orgId\"]}}/notification-settings"
						}
					}
				},
				{
					"name": "Delete Pending User Provision",
					"value": "Delete Pending User Provision",
					"action": "Delete pending user provision",
					"description": "Delete pending user provision",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/org/{{$parameter[\"orgId\"]}}/provision"
						}
					}
				},
				{
					"name": "List Pending User Provisions",
					"value": "List Pending User Provisions",
					"action": "List pending user provisions",
					"description": "List pending user provisions",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/org/{{$parameter[\"orgId\"]}}/provision"
						}
					}
				},
				{
					"name": "Provision A User To The Organization",
					"value": "Provision A User To The Organization",
					"action": "Provision a user to the organization",
					"description": "Provision a user to the organization",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/org/{{$parameter[\"orgId\"]}}/provision"
						}
					}
				},
				{
					"name": "View Organization Settings",
					"value": "View Organization Settings",
					"action": "View organization settings",
					"description": "View organization settings",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/org/{{$parameter[\"orgId\"]}}/settings"
						}
					}
				},
				{
					"name": "Update Organization Settings",
					"value": "Update Organization Settings",
					"action": "Update organization settings",
					"description": "Settings that are not provided will not be modified.",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/org/{{$parameter[\"orgId\"]}}/settings"
						}
					}
				},
				{
					"name": "List All The Organizations A User Belongs To",
					"value": "List All The Organizations A User Belongs To",
					"action": "List all the organizations a user belongs to",
					"description": "List all the organizations a user belongs to",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/orgs"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "POST /org",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Organizations"
					],
					"operation": [
						"Create A New Organization"
					]
				}
			}
		},
		{
			"displayName": "Group ID",
			"name": "groupId",
			"type": "string",
			"default": "",
			"description": "The group ID. The `API_KEY` must have access to this group.",
			"routing": {
				"send": {
					"property": "groupId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Organizations"
					],
					"operation": [
						"Create A New Organization"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "",
			"description": "The name of the new organization",
			"routing": {
				"send": {
					"property": "name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Organizations"
					],
					"operation": [
						"Create A New Organization"
					]
				}
			}
		},
		{
			"displayName": "Source Org ID",
			"name": "sourceOrgId",
			"type": "string",
			"default": "",
			"description": "The id of an organization to copy settings from.\n\nIf provided, this organization must be associated with the same group.\n\nThe items that will be copied are: \nSource control integrations (GitHub, GitLab, BitBucket)\n\\+ Container registries integrations (ACR, Docker Hub, ECR, GCR)\n\\+ Container orchestrators integrations (Kubernetes)\n\\+ PaaS and Serverless Integrations (Heroku, AWS Lambda)\n\\+ Notification integrations (Slack, Jira)\n\\+ Policies\n\\+ Ignore settings\n\\+ Language settings\n\\+ Infrastructure as Code settings\n\\+ Snyk Code settings\n\nThe following will not be copied across:\nService accounts\n\\+ Members\n\\+ Projects\n\\+ Notification preferences",
			"routing": {
				"send": {
					"property": "sourceOrgId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Organizations"
					],
					"operation": [
						"Create A New Organization"
					]
				}
			}
		},
		{
			"displayName": "DELETE /org/{orgId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Organizations"
					],
					"operation": [
						"Remove Organization"
					]
				}
			}
		},
		{
			"displayName": "Org ID",
			"name": "orgId",
			"required": true,
			"description": "The organization ID. The `API_KEY` must have permission to delete the provided organization. Currently this operation is only supported for organizations without any projects.",
			"default": "4a18d42f-0706-4ad0-b127-24078731fbed",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Organizations"
					],
					"operation": [
						"Remove Organization"
					]
				}
			}
		},
		{
			"displayName": "POST /org/{orgId}/invite",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Organizations"
					],
					"operation": [
						"Invite Users"
					]
				}
			}
		},
		{
			"displayName": "Org ID",
			"name": "orgId",
			"required": true,
			"description": "The organization ID. The `API_KEY` must have admin access to this organization.",
			"default": "4a18d42f-0706-4ad0-b127-24078731fbed",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Organizations"
					],
					"operation": [
						"Invite Users"
					]
				}
			}
		},
		{
			"displayName": "Email",
			"name": "email",
			"type": "string",
			"default": "",
			"description": "The email of the user.",
			"routing": {
				"send": {
					"property": "email",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Organizations"
					],
					"operation": [
						"Invite Users"
					]
				}
			}
		},
		{
			"displayName": "Is Admin",
			"name": "isAdmin",
			"type": "boolean",
			"default": true,
			"description": "(optional) Set the role as admin.",
			"routing": {
				"send": {
					"property": "isAdmin",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Organizations"
					],
					"operation": [
						"Invite Users"
					]
				}
			}
		},
		{
			"displayName": "GET /org/{orgId}/members",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Organizations"
					],
					"operation": [
						"List Members"
					]
				}
			}
		},
		{
			"displayName": "Org ID",
			"name": "orgId",
			"required": true,
			"description": "The organization ID.",
			"default": "4a18d42f-0706-4ad0-b127-24078731fbed",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Organizations"
					],
					"operation": [
						"List Members"
					]
				}
			}
		},
		{
			"displayName": "Include Group Admins",
			"name": "includeGroupAdmins",
			"description": "Include group administrators who also have access to this organization.",
			"default": "true",
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "includeGroupAdmins",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Organizations"
					],
					"operation": [
						"List Members"
					]
				}
			}
		},
		{
			"displayName": "PUT /org/{orgId}/members/update/{userId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Organizations"
					],
					"operation": [
						"Update A Members Role In The Organization"
					]
				}
			}
		},
		{
			"displayName": "Org ID",
			"name": "orgId",
			"required": true,
			"description": "The organization ID. The `API_KEY` must have admin access to this organization.",
			"default": "4a18d42f-0706-4ad0-b127-24078731fbed",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Organizations"
					],
					"operation": [
						"Update A Members Role In The Organization"
					]
				}
			}
		},
		{
			"displayName": "User ID",
			"name": "userId",
			"required": true,
			"description": "The user ID.",
			"default": "4a18d42f-0706-4ad0-b127-24078731fbed",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Organizations"
					],
					"operation": [
						"Update A Members Role In The Organization"
					]
				}
			}
		},
		{
			"displayName": "Role Public ID",
			"name": "rolePublicId",
			"type": "string",
			"default": "",
			"description": "The new role public ID to update the user to.",
			"routing": {
				"send": {
					"property": "rolePublicId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Organizations"
					],
					"operation": [
						"Update A Members Role In The Organization"
					]
				}
			}
		},
		{
			"displayName": "DELETE /org/{orgId}/members/{userId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Organizations"
					],
					"operation": [
						"Remove A Member From The Organization"
					]
				}
			}
		},
		{
			"displayName": "Org ID",
			"name": "orgId",
			"required": true,
			"description": "The organization ID. The `API_KEY` must admin have access to this organization.",
			"default": "4a18d42f-0706-4ad0-b127-24078731fbed",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Organizations"
					],
					"operation": [
						"Remove A Member From The Organization"
					]
				}
			}
		},
		{
			"displayName": "User ID",
			"name": "userId",
			"required": true,
			"description": "The user ID we want to remove.",
			"default": "4a18d42f-0706-4ad0-b127-24078731fbed",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Organizations"
					],
					"operation": [
						"Remove A Member From The Organization"
					]
				}
			}
		},
		{
			"displayName": "PUT /org/{orgId}/members/{userId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Organizations"
					],
					"operation": [
						"Update A Member In The Organization"
					]
				}
			}
		},
		{
			"displayName": "Org ID",
			"name": "orgId",
			"required": true,
			"description": "The organization ID. The `API_KEY` must have admin access to this organization.",
			"default": "4a18d42f-0706-4ad0-b127-24078731fbed",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Organizations"
					],
					"operation": [
						"Update A Member In The Organization"
					]
				}
			}
		},
		{
			"displayName": "User ID",
			"name": "userId",
			"required": true,
			"description": "The user ID.",
			"default": "4a18d42f-0706-4ad0-b127-24078731fbed",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Organizations"
					],
					"operation": [
						"Update A Member In The Organization"
					]
				}
			}
		},
		{
			"displayName": "Role",
			"name": "role",
			"type": "string",
			"default": "",
			"description": "The new role of the user, \"admin\" or \"collaborator\".",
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
						"Organizations"
					],
					"operation": [
						"Update A Member In The Organization"
					]
				}
			}
		},
		{
			"displayName": "GET /org/{orgId}/notification-settings",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Organizations"
					],
					"operation": [
						"GET Org Notification Settings"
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
						"Organizations"
					],
					"operation": [
						"GET Org Notification Settings"
					]
				}
			}
		},
		{
			"displayName": "PUT /org/{orgId}/notification-settings",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Organizations"
					],
					"operation": [
						"Set Notification Settings"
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
						"Organizations"
					],
					"operation": [
						"Set Notification Settings"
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
						"Organizations"
					],
					"operation": [
						"Set Notification Settings"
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
						"Organizations"
					],
					"operation": [
						"Set Notification Settings"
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
						"Organizations"
					],
					"operation": [
						"Set Notification Settings"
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
						"Organizations"
					],
					"operation": [
						"Set Notification Settings"
					]
				}
			}
		},
		{
			"displayName": "DELETE /org/{orgId}/provision",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Organizations"
					],
					"operation": [
						"Delete Pending User Provision"
					]
				}
			}
		},
		{
			"displayName": "Org ID",
			"name": "orgId",
			"required": true,
			"description": "The organization ID.",
			"default": "25065eb1-109c-4c3e-9503-68fc56ef6f44",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Organizations"
					],
					"operation": [
						"Delete Pending User Provision"
					]
				}
			}
		},
		{
			"displayName": "GET /org/{orgId}/provision",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Organizations"
					],
					"operation": [
						"List Pending User Provisions"
					]
				}
			}
		},
		{
			"displayName": "Org ID",
			"name": "orgId",
			"required": true,
			"description": "The organization ID.",
			"default": "25065eb1-109c-4c3e-9503-68fc56ef6f44",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Organizations"
					],
					"operation": [
						"List Pending User Provisions"
					]
				}
			}
		},
		{
			"displayName": "POST /org/{orgId}/provision",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Organizations"
					],
					"operation": [
						"Provision A User To The Organization"
					]
				}
			}
		},
		{
			"displayName": "Org ID",
			"name": "orgId",
			"required": true,
			"description": "The organization ID. The `API_KEY` must not exceed the permissions being granted to the provisioned user.",
			"default": "25065eb1-109c-4c3e-9503-68fc56ef6f44",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Organizations"
					],
					"operation": [
						"Provision A User To The Organization"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Email",
			"name": "email",
			"type": "string",
			"default": "",
			"description": "The email of the user.",
			"routing": {
				"send": {
					"property": "email",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Organizations"
					],
					"operation": [
						"Provision A User To The Organization"
					]
				}
			}
		},
		{
			"displayName": "Role",
			"name": "role",
			"type": "string",
			"default": "",
			"description": "Deprecated. Name of the role to grant this user. Must be one of `ADMIN`, `COLLABORATOR`, or `RESTRICTED_COLLABORATOR`. This field is invalid if `rolePublicId` is supplied with the request.",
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
						"Organizations"
					],
					"operation": [
						"Provision A User To The Organization"
					]
				}
			}
		},
		{
			"displayName": "Role Public ID",
			"name": "rolePublicId",
			"type": "string",
			"default": "",
			"description": "ID of the role to grant this user.",
			"routing": {
				"send": {
					"property": "rolePublicId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Organizations"
					],
					"operation": [
						"Provision A User To The Organization"
					]
				}
			}
		},
		{
			"displayName": "GET /org/{orgId}/settings",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Organizations"
					],
					"operation": [
						"View Organization Settings"
					]
				}
			}
		},
		{
			"displayName": "Org ID",
			"name": "orgId",
			"required": true,
			"description": "The organization ID. The `API_KEY` must have access to this organization.",
			"default": "25065eb1-109c-4c3e-9503-68fc56ef6f44",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Organizations"
					],
					"operation": [
						"View Organization Settings"
					]
				}
			}
		},
		{
			"displayName": "PUT /org/{orgId}/settings",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Organizations"
					],
					"operation": [
						"Update Organization Settings"
					]
				}
			}
		},
		{
			"displayName": "Org ID",
			"name": "orgId",
			"required": true,
			"description": "The organization ID. The `API_KEY` must have admin access to this organization.",
			"default": "25065eb1-109c-4c3e-9503-68fc56ef6f44",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Organizations"
					],
					"operation": [
						"Update Organization Settings"
					]
				}
			}
		},
		{
			"displayName": "Request Access",
			"name": "requestAccess",
			"type": "json",
			"default": "{}",
			"description": "Can only be updated if `API_KEY` has edit access to request access settings.",
			"routing": {
				"send": {
					"property": "requestAccess",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Organizations"
					],
					"operation": [
						"Update Organization Settings"
					]
				}
			}
		},
		{
			"displayName": "GET /orgs",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Organizations"
					],
					"operation": [
						"List All The Organizations A User Belongs To"
					]
				}
			}
		},
];
