import type { INodeProperties } from 'n8n-workflow';

export const projectsDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					]
				}
			},
			"options": [
				{
					"name": "Delete A Project",
					"value": "Delete A Project",
					"action": "Delete a project",
					"description": "Delete a project",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/org/{{$parameter[\"orgId\"]}}/project/{{$parameter[\"projectId\"]}}"
						}
					}
				},
				{
					"name": "Retrieve A Single Project",
					"value": "Retrieve A Single Project",
					"action": "Retrieve a single project",
					"description": "Retrieve a single project",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/org/{{$parameter[\"orgId\"]}}/project/{{$parameter[\"projectId\"]}}"
						}
					}
				},
				{
					"name": "Update A Project",
					"value": "Update A Project",
					"action": "Update a project",
					"description": "Update a project",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/org/{{$parameter[\"orgId\"]}}/project/{{$parameter[\"projectId\"]}}"
						}
					}
				},
				{
					"name": "Activate",
					"value": "Activate",
					"action": "Activate",
					"description": "Activating a project will:\n\n- Add a repository webhook for supported integrations.\n\n- Enable pull request tests for new vulnerabilities.\n\n- Open Fix pull request for newly disclosed vulnerabilities.\n\n- Enable recurring tests, sending email alerts about newly disclosed vulnerabilities.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/org/{{$parameter[\"orgId\"]}}/project/{{$parameter[\"projectId\"]}}/activate"
						}
					}
				},
				{
					"name": "List All Aggregated Issues",
					"value": "List All Aggregated Issues",
					"action": "List all Aggregated issues",
					"description": "List all Aggregated issues",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/org/{{$parameter[\"orgId\"]}}/project/{{$parameter[\"projectId\"]}}/aggregated-issues"
						}
					}
				},
				{
					"name": "Applying Attributes",
					"value": "Applying Attributes",
					"action": "Applying attributes",
					"description": "Applies an attribute to the provided project.\nIt is possible to assign multiple values to each attribute, but you can only assign values to one of the predefined attribute categories, using the predefined options for this category.\nAssigning an attribute requires the caller to be either an Organization Administrator or a Group Administrator.\nAssigning an attribute will override any existing values that the specific attribute already has set.\nIn order to clear out an attribute value, an empty array can be set.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/org/{{$parameter[\"orgId\"]}}/project/{{$parameter[\"projectId\"]}}/attributes"
						}
					}
				},
				{
					"name": "Deactivate",
					"value": "Deactivate",
					"action": "Deactivate",
					"description": "Deactivating a project will:\n\n- Disable pull request tests for new vulnerabilities.\n\n- Disable Fix pull request from being opened for newly disclosed vulnerabilities.\n\n- Disable recurring tests - email alerts about newly disclosed vulnerabilities will be turned off.\n\n- If the repository has no other active projects, then remove any webhooks related to the project.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/org/{{$parameter[\"orgId\"]}}/project/{{$parameter[\"projectId\"]}}/deactivate"
						}
					}
				},
				{
					"name": "Get Project Dependency Graph",
					"value": "Get Project Dependency Graph",
					"action": "Get Project dependency graph",
					"description": "Get Project dependency graph",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/org/{{$parameter[\"orgId\"]}}/project/{{$parameter[\"projectId\"]}}/dep-graph"
						}
					}
				},
				{
					"name": "List All Project Snapshots",
					"value": "List All Project Snapshots",
					"action": "List all project snapshots",
					"description": "List all project snapshots",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/org/{{$parameter[\"orgId\"]}}/project/{{$parameter[\"projectId\"]}}/history"
						}
					}
				},
				{
					"name": "List All Project Snapshot Aggregated Issues",
					"value": "List All Project Snapshot Aggregated Issues",
					"action": "List all project snapshot aggregated issues",
					"description": "List all project snapshot aggregated issues",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/org/{{$parameter[\"orgId\"]}}/project/{{$parameter[\"projectId\"]}}/history/{{$parameter[\"snapshotId\"]}}/aggregated-issues"
						}
					}
				},
				{
					"name": "List All Project Snapshot Issue Paths",
					"value": "List All Project Snapshot Issue Paths",
					"action": "List all project snapshot issue paths",
					"description": "List all project snapshot issue paths",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/org/{{$parameter[\"orgId\"]}}/project/{{$parameter[\"projectId\"]}}/history/{{$parameter[\"snapshotId\"]}}/issue/{{$parameter[\"issueId\"]}}/paths"
						}
					}
				},
				{
					"name": "Delete Ignores",
					"value": "Delete Ignores",
					"action": "Delete ignores",
					"description": "Delete ignores",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/org/{{$parameter[\"orgId\"]}}/project/{{$parameter[\"projectId\"]}}/ignore/{{$parameter[\"issueId\"]}}"
						}
					}
				},
				{
					"name": "Retrieve Ignore",
					"value": "Retrieve Ignore",
					"action": "Retrieve ignore",
					"description": "Retrieve ignore",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/org/{{$parameter[\"orgId\"]}}/project/{{$parameter[\"projectId\"]}}/ignore/{{$parameter[\"issueId\"]}}"
						}
					}
				},
				{
					"name": "Add Ignore",
					"value": "Add Ignore",
					"action": "Add ignore",
					"description": "Add ignore",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/org/{{$parameter[\"orgId\"]}}/project/{{$parameter[\"projectId\"]}}/ignore/{{$parameter[\"issueId\"]}}"
						}
					}
				},
				{
					"name": "Replace Ignores",
					"value": "Replace Ignores",
					"action": "Replace ignores",
					"description": "Replace ignores",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/org/{{$parameter[\"orgId\"]}}/project/{{$parameter[\"projectId\"]}}/ignore/{{$parameter[\"issueId\"]}}"
						}
					}
				},
				{
					"name": "List All Ignores",
					"value": "List All Ignores",
					"action": "List all ignores",
					"description": "Temporary ignores include an `expires` attribute, while permanent ignores do not.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/org/{{$parameter[\"orgId\"]}}/project/{{$parameter[\"projectId\"]}}/ignores"
						}
					}
				},
				{
					"name": "Create Jira Issue",
					"value": "Create Jira Issue",
					"action": "Create jira issue",
					"description": "Create jira issue",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/org/{{$parameter[\"orgId\"]}}/project/{{$parameter[\"projectId\"]}}/issue/{{$parameter[\"issueId\"]}}/jira-issue"
						}
					}
				},
				{
					"name": "List All Project Issue Paths",
					"value": "List All Project Issue Paths",
					"action": "List all project issue paths",
					"description": "List all project issue paths",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/org/{{$parameter[\"orgId\"]}}/project/{{$parameter[\"projectId\"]}}/issue/{{$parameter[\"issueId\"]}}/paths"
						}
					}
				},
				{
					"name": "List All Jira Issues",
					"value": "List All Jira Issues",
					"action": "List all jira issues",
					"description": "List all jira issues",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/org/{{$parameter[\"orgId\"]}}/project/{{$parameter[\"projectId\"]}}/jira-issues"
						}
					}
				},
				{
					"name": "Move Project To A Different Organization",
					"value": "Move Project To A Different Organization",
					"action": "Move project to a different organization",
					"description": "Note: when moving a project to a new organization, the historical data used for reporting does not move with it.",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/org/{{$parameter[\"orgId\"]}}/project/{{$parameter[\"projectId\"]}}/move"
						}
					}
				},
				{
					"name": "Delete Project Settings",
					"value": "Delete Project Settings",
					"action": "Delete project settings",
					"description": "Deleting project settings will set the project to inherit default settings from its integration.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/org/{{$parameter[\"orgId\"]}}/project/{{$parameter[\"projectId\"]}}/settings"
						}
					}
				},
				{
					"name": "List Project Settings",
					"value": "List Project Settings",
					"action": "List project settings",
					"description": "List project settings",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/org/{{$parameter[\"orgId\"]}}/project/{{$parameter[\"projectId\"]}}/settings"
						}
					}
				},
				{
					"name": "Update Project Settings",
					"value": "Update Project Settings",
					"action": "Update project settings",
					"description": "Update project settings",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/org/{{$parameter[\"orgId\"]}}/project/{{$parameter[\"projectId\"]}}/settings"
						}
					}
				},
				{
					"name": "Add A Tag To A Project",
					"value": "Add A Tag To A Project",
					"action": "Add a tag to a project",
					"description": "​",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/org/{{$parameter[\"orgId\"]}}/project/{{$parameter[\"projectId\"]}}/tags"
						}
					}
				},
				{
					"name": "Remove A Tag From A Project",
					"value": "Remove A Tag From A Project",
					"action": "Remove a tag from a project",
					"description": "Remove a tag from a project",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/org/{{$parameter[\"orgId\"]}}/project/{{$parameter[\"projectId\"]}}/tags/remove"
						}
					}
				},
				{
					"name": "List All Projects",
					"value": "List All Projects",
					"action": "List all projects",
					"description": "List all projects",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/org/{{$parameter[\"orgId\"]}}/projects"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "DELETE /org/{orgId}/project/{projectId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Delete A Project"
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
						"Projects"
					],
					"operation": [
						"Delete A Project"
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
						"Projects"
					],
					"operation": [
						"Delete A Project"
					]
				}
			}
		},
		{
			"displayName": "GET /org/{orgId}/project/{projectId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Retrieve A Single Project"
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
						"Projects"
					],
					"operation": [
						"Retrieve A Single Project"
					]
				}
			}
		},
		{
			"displayName": "Project ID",
			"name": "projectId",
			"required": true,
			"description": "The project ID.",
			"default": "463c1ee5-31bc-428c-b451-b79a3270db08",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Retrieve A Single Project"
					]
				}
			}
		},
		{
			"displayName": "PUT /org/{orgId}/project/{projectId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Update A Project"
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
						"Projects"
					],
					"operation": [
						"Update A Project"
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
						"Projects"
					],
					"operation": [
						"Update A Project"
					]
				}
			}
		},
		{
			"displayName": "Branch",
			"name": "branch",
			"type": "string",
			"default": "",
			"description": "The branch that this project should be monitoring",
			"routing": {
				"send": {
					"property": "branch",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Update A Project"
					]
				}
			}
		},
		{
			"displayName": "Owner",
			"name": "owner",
			"type": "json",
			"default": "{}",
			"description": "Set to `null` to remove all ownership. User must be a member of the same organization as the project.",
			"routing": {
				"send": {
					"property": "owner",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Update A Project"
					]
				}
			}
		},
		{
			"displayName": "POST /org/{orgId}/project/{projectId}/activate",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Activate"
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
						"Projects"
					],
					"operation": [
						"Activate"
					]
				}
			}
		},
		{
			"displayName": "Project ID",
			"name": "projectId",
			"required": true,
			"description": "The project ID.",
			"default": "463c1ee5-31bc-428c-b451-b79a3270db08",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Activate"
					]
				}
			}
		},
		{
			"displayName": "POST /org/{orgId}/project/{projectId}/aggregated-issues",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"List All Aggregated Issues"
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
						"Projects"
					],
					"operation": [
						"List All Aggregated Issues"
					]
				}
			}
		},
		{
			"displayName": "Project ID",
			"name": "projectId",
			"required": true,
			"description": "The project ID to return issues for.",
			"default": "6d5813be-7e6d-4ab8-80c2-1e3e2a454545",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"List All Aggregated Issues"
					]
				}
			}
		},
		{
			"displayName": "Filters",
			"name": "filters",
			"type": "json",
			"default": "{\n  \"exploitMaturity\": [\n    null\n  ],\n  \"priority\": {\n    \"score\": {}\n  },\n  \"severities\": [\n    null\n  ],\n  \"types\": [\n    null\n  ]\n}",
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
						"Projects"
					],
					"operation": [
						"List All Aggregated Issues"
					]
				}
			}
		},
		{
			"displayName": "Include Description",
			"name": "includeDescription",
			"type": "boolean",
			"default": true,
			"description": "If set to `true`, Include issue's description, if set to `false` (by default), it won't (Non-IaC projects only)",
			"routing": {
				"send": {
					"property": "includeDescription",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"List All Aggregated Issues"
					]
				}
			}
		},
		{
			"displayName": "Include Introduced Through",
			"name": "includeIntroducedThrough",
			"type": "boolean",
			"default": true,
			"description": "If set to `true`, Include issue's introducedThrough, if set to `false` (by default), it won't. It's for container only projects (Non-IaC projects only)",
			"routing": {
				"send": {
					"property": "includeIntroducedThrough",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"List All Aggregated Issues"
					]
				}
			}
		},
		{
			"displayName": "POST /org/{orgId}/project/{projectId}/attributes",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Applying Attributes"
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
						"Projects"
					],
					"operation": [
						"Applying Attributes"
					]
				}
			}
		},
		{
			"displayName": "Project ID",
			"name": "projectId",
			"required": true,
			"description": "The project ID to remove a tag from",
			"default": "6d5813be-7e6d-4ab8-80c2-1e3e2a454545",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Applying Attributes"
					]
				}
			}
		},
		{
			"displayName": "Criticality",
			"name": "criticality",
			"type": "json",
			"default": "[\n  null\n]",
			"routing": {
				"send": {
					"property": "criticality",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Applying Attributes"
					]
				}
			}
		},
		{
			"displayName": "Environment",
			"name": "environment",
			"type": "json",
			"default": "[\n  null\n]",
			"routing": {
				"send": {
					"property": "environment",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Applying Attributes"
					]
				}
			}
		},
		{
			"displayName": "Lifecycle",
			"name": "lifecycle",
			"type": "json",
			"default": "[\n  null\n]",
			"routing": {
				"send": {
					"property": "lifecycle",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Applying Attributes"
					]
				}
			}
		},
		{
			"displayName": "POST /org/{orgId}/project/{projectId}/deactivate",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Deactivate"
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
						"Projects"
					],
					"operation": [
						"Deactivate"
					]
				}
			}
		},
		{
			"displayName": "Project ID",
			"name": "projectId",
			"required": true,
			"description": "The project ID.",
			"default": "463c1ee5-31bc-428c-b451-b79a3270db08",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Deactivate"
					]
				}
			}
		},
		{
			"displayName": "GET /org/{orgId}/project/{projectId}/dep-graph",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Get Project Dependency Graph"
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
						"Projects"
					],
					"operation": [
						"Get Project Dependency Graph"
					]
				}
			}
		},
		{
			"displayName": "Project ID",
			"name": "projectId",
			"required": true,
			"description": "The project ID to return issues for.",
			"default": "6d5813be-7e6d-4ab8-80c2-1e3e2a454545",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Get Project Dependency Graph"
					]
				}
			}
		},
		{
			"displayName": "POST /org/{orgId}/project/{projectId}/history",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"List All Project Snapshots"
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
						"Projects"
					],
					"operation": [
						"List All Project Snapshots"
					]
				}
			}
		},
		{
			"displayName": "Project ID",
			"name": "projectId",
			"required": true,
			"description": "The project ID to return snapshots for.",
			"default": "6d5813be-7e6d-4ab8-80c2-1e3e2a454545",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"List All Project Snapshots"
					]
				}
			}
		},
		{
			"displayName": "Per Page",
			"name": "perPage",
			"description": "The number of results to return (the default is 10, the maximum is 100).",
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
						"Projects"
					],
					"operation": [
						"List All Project Snapshots"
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
						"Projects"
					],
					"operation": [
						"List All Project Snapshots"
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
						"Projects"
					],
					"operation": [
						"List All Project Snapshots"
					]
				}
			}
		},
		{
			"displayName": "POST /org/{orgId}/project/{projectId}/history/{snapshotId}/aggregated-issues",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"List All Project Snapshot Aggregated Issues"
					]
				}
			}
		},
		{
			"displayName": "Org ID",
			"name": "orgId",
			"required": true,
			"description": "The organization ID. The `API_KEY` must have access to this organization.",
			"default": "2d5c4d0c-c6d6-4658-a703-c2721c135b26",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"List All Project Snapshot Aggregated Issues"
					]
				}
			}
		},
		{
			"displayName": "Project ID",
			"name": "projectId",
			"required": true,
			"description": "The project ID.",
			"default": "6d5813be-7e6d-4ab8-80c2-1e3e2a454545",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"List All Project Snapshot Aggregated Issues"
					]
				}
			}
		},
		{
			"displayName": "Snapshot ID",
			"name": "snapshotId",
			"required": true,
			"description": "The snapshot ID. If set to latest, the most recent snapshot will be used.",
			"default": "6d5813be-7e6d-4ab8-80c2-1e3e2a454553",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"List All Project Snapshot Aggregated Issues"
					]
				}
			}
		},
		{
			"displayName": "Filters",
			"name": "filters",
			"type": "json",
			"default": "{\n  \"exploitMaturity\": [\n    null\n  ],\n  \"priority\": {\n    \"score\": {}\n  },\n  \"severities\": [\n    null\n  ],\n  \"types\": [\n    null\n  ]\n}",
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
						"Projects"
					],
					"operation": [
						"List All Project Snapshot Aggregated Issues"
					]
				}
			}
		},
		{
			"displayName": "Include Description",
			"name": "includeDescription",
			"type": "boolean",
			"default": true,
			"description": "If set to `true`, Include issue's description, if set to `false` (by default), it won't (Non-IaC projects only)",
			"routing": {
				"send": {
					"property": "includeDescription",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"List All Project Snapshot Aggregated Issues"
					]
				}
			}
		},
		{
			"displayName": "Include Introduced Through",
			"name": "includeIntroducedThrough",
			"type": "boolean",
			"default": true,
			"description": "If set to `true`, Include issue's introducedThrough, if set to `false` (by default), it won't. It's for container only projects (Non-IaC projects only)",
			"routing": {
				"send": {
					"property": "includeIntroducedThrough",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"List All Project Snapshot Aggregated Issues"
					]
				}
			}
		},
		{
			"displayName": "GET /org/{orgId}/project/{projectId}/history/{snapshotId}/issue/{issueId}/paths",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"List All Project Snapshot Issue Paths"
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
						"Projects"
					],
					"operation": [
						"List All Project Snapshot Issue Paths"
					]
				}
			}
		},
		{
			"displayName": "Project ID",
			"name": "projectId",
			"required": true,
			"description": "The project ID for which to return issue paths.",
			"default": "6d5813be-7e6d-4ab8-80c2-1e3e2a454545",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"List All Project Snapshot Issue Paths"
					]
				}
			}
		},
		{
			"displayName": "Snapshot ID",
			"name": "snapshotId",
			"required": true,
			"description": "The project snapshot ID for which to return issue paths. If set to `latest`, the most recent snapshot will be used. Use the \"List all project snapshots\" endpoint to find suitable values for this.",
			"default": "6d5813be-7e6d-4ab8-80c2-1e3e2a454553",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"List All Project Snapshot Issue Paths"
					]
				}
			}
		},
		{
			"displayName": "Issue ID",
			"name": "issueId",
			"required": true,
			"description": "The issue ID for which to return issue paths.",
			"default": "SNYK-JS-LODASH-590103",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"List All Project Snapshot Issue Paths"
					]
				}
			}
		},
		{
			"displayName": "Per Page",
			"name": "perPage",
			"description": "The number of results to return per page (1 - 1000, inclusive).",
			"default": "3",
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
						"Projects"
					],
					"operation": [
						"List All Project Snapshot Issue Paths"
					]
				}
			}
		},
		{
			"displayName": "Page",
			"name": "page",
			"description": "The page of results to return.",
			"default": "2",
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
						"Projects"
					],
					"operation": [
						"List All Project Snapshot Issue Paths"
					]
				}
			}
		},
		{
			"displayName": "DELETE /org/{orgId}/project/{projectId}/ignore/{issueId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Delete Ignores"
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
						"Projects"
					],
					"operation": [
						"Delete Ignores"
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
						"Projects"
					],
					"operation": [
						"Delete Ignores"
					]
				}
			}
		},
		{
			"displayName": "Issue ID",
			"name": "issueId",
			"required": true,
			"description": "Automatically added",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Delete Ignores"
					]
				}
			}
		},
		{
			"displayName": "GET /org/{orgId}/project/{projectId}/ignore/{issueId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Retrieve Ignore"
					]
				}
			}
		},
		{
			"displayName": "Org ID",
			"name": "orgId",
			"required": true,
			"description": "The organization ID to modify ignores for. The `API_KEY` must have access to this organization.",
			"default": "4a18d42f-0706-4ad0-b127-24078731fbed",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Retrieve Ignore"
					]
				}
			}
		},
		{
			"displayName": "Project ID",
			"name": "projectId",
			"required": true,
			"description": "The project ID to modify ignores for.",
			"default": "463c1ee5-31bc-428c-b451-b79a3270db08",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Retrieve Ignore"
					]
				}
			}
		},
		{
			"displayName": "Issue ID",
			"name": "issueId",
			"required": true,
			"description": "The issue ID to modify ignores for. Can be a vulnerability or a license Issue.",
			"default": "npm:qs:20140806-1",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Retrieve Ignore"
					]
				}
			}
		},
		{
			"displayName": "POST /org/{orgId}/project/{projectId}/ignore/{issueId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Add Ignore"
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
						"Projects"
					],
					"operation": [
						"Add Ignore"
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
						"Projects"
					],
					"operation": [
						"Add Ignore"
					]
				}
			}
		},
		{
			"displayName": "Issue ID",
			"name": "issueId",
			"required": true,
			"description": "Automatically added",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Add Ignore"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Disregard If Fixable",
			"name": "disregardIfFixable",
			"type": "boolean",
			"default": true,
			"description": "Only ignore the issue if no upgrade or patch is available.",
			"routing": {
				"send": {
					"property": "disregardIfFixable",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Add Ignore"
					]
				}
			}
		},
		{
			"displayName": "Expires",
			"name": "expires",
			"type": "string",
			"default": "",
			"description": "The timestamp that the issue will no longer be ignored.",
			"routing": {
				"send": {
					"property": "expires",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Add Ignore"
					]
				}
			}
		},
		{
			"displayName": "Ignore Path",
			"name": "ignorePath",
			"type": "string",
			"default": "",
			"description": "The path to ignore (default is `*` which represents all paths).",
			"routing": {
				"send": {
					"property": "ignorePath",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Add Ignore"
					]
				}
			}
		},
		{
			"displayName": "Reason",
			"name": "reason",
			"type": "string",
			"default": "",
			"description": "The reason that the issue was ignored.",
			"routing": {
				"send": {
					"property": "reason",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Add Ignore"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Reason Type",
			"name": "reasonType",
			"type": "options",
			"default": "not-vulnerable",
			"description": "The classification of the ignore.",
			"options": [
				{
					"name": "Not Vulnerable",
					"value": "not-vulnerable"
				},
				{
					"name": "Wont Fix",
					"value": "wont-fix"
				},
				{
					"name": "Temporary Ignore",
					"value": "temporary-ignore"
				}
			],
			"routing": {
				"send": {
					"property": "reasonType",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Add Ignore"
					]
				}
			}
		},
		{
			"displayName": "PUT /org/{orgId}/project/{projectId}/ignore/{issueId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Replace Ignores"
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
						"Projects"
					],
					"operation": [
						"Replace Ignores"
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
						"Projects"
					],
					"operation": [
						"Replace Ignores"
					]
				}
			}
		},
		{
			"displayName": "Issue ID",
			"name": "issueId",
			"required": true,
			"description": "Automatically added",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Replace Ignores"
					]
				}
			}
		},
		{
			"displayName": "GET /org/{orgId}/project/{projectId}/ignores",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"List All Ignores"
					]
				}
			}
		},
		{
			"displayName": "Org ID",
			"name": "orgId",
			"required": true,
			"description": "The organization ID to list ignores for. The `API_KEY` must have access to this organization.",
			"default": "4a18d42f-0706-4ad0-b127-24078731fbed",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"List All Ignores"
					]
				}
			}
		},
		{
			"displayName": "Project ID",
			"name": "projectId",
			"required": true,
			"description": "The project ID to list ignores for.",
			"default": "463c1ee5-31bc-428c-b451-b79a3270db08",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"List All Ignores"
					]
				}
			}
		},
		{
			"displayName": "POST /org/{orgId}/project/{projectId}/issue/{issueId}/jira-issue",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Create Jira Issue"
					]
				}
			}
		},
		{
			"displayName": "Issue ID",
			"name": "issueId",
			"required": true,
			"description": "The issue ID to create Jira issue for.",
			"default": "npm:qs:20140806-1",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Create Jira Issue"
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
						"Projects"
					],
					"operation": [
						"Create Jira Issue"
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
						"Projects"
					],
					"operation": [
						"Create Jira Issue"
					]
				}
			}
		},
		{
			"displayName": "Fields",
			"name": "fields",
			"type": "json",
			"default": "{\n  \"issuetype\": {},\n  \"project\": {}\n}",
			"routing": {
				"send": {
					"property": "fields",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Create Jira Issue"
					]
				}
			}
		},
		{
			"displayName": "GET /org/{orgId}/project/{projectId}/issue/{issueId}/paths",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"List All Project Issue Paths"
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
						"Projects"
					],
					"operation": [
						"List All Project Issue Paths"
					]
				}
			}
		},
		{
			"displayName": "Project ID",
			"name": "projectId",
			"required": true,
			"description": "The project ID for which to return issue paths.",
			"default": "6d5813be-7e6d-4ab8-80c2-1e3e2a454545",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"List All Project Issue Paths"
					]
				}
			}
		},
		{
			"displayName": "Issue ID",
			"name": "issueId",
			"required": true,
			"description": "The issue ID for which to return issue paths.",
			"default": "SNYK-JS-LODASH-590103",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"List All Project Issue Paths"
					]
				}
			}
		},
		{
			"displayName": "Snapshot ID",
			"name": "snapshotId",
			"description": "The project snapshot ID for which to return issue paths. If set to `latest`, the most recent snapshot will be used. Use the \"List all project snapshots\" endpoint to find suitable values for this.",
			"default": "6d5813be-7e6d-4ab8-80c2-1e3e2a454553",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "snapshotId",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"List All Project Issue Paths"
					]
				}
			}
		},
		{
			"displayName": "Per Page",
			"name": "perPage",
			"description": "The number of results to return per page (1 - 1000, inclusive).",
			"default": "3",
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
						"Projects"
					],
					"operation": [
						"List All Project Issue Paths"
					]
				}
			}
		},
		{
			"displayName": "Page",
			"name": "page",
			"description": "The page of results to return.",
			"default": "2",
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
						"Projects"
					],
					"operation": [
						"List All Project Issue Paths"
					]
				}
			}
		},
		{
			"displayName": "GET /org/{orgId}/project/{projectId}/jira-issues",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"List All Jira Issues"
					]
				}
			}
		},
		{
			"displayName": "Org ID",
			"name": "orgId",
			"required": true,
			"description": "The organization ID to list Jira issues for. The `API_KEY` must have access to this organization.",
			"default": "4a18d42f-0706-4ad0-b127-24078731fbed",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"List All Jira Issues"
					]
				}
			}
		},
		{
			"displayName": "Project ID",
			"name": "projectId",
			"required": true,
			"description": "The project ID to list Jira issues for.",
			"default": "463c1ee5-31bc-428c-b451-b79a3270db08",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"List All Jira Issues"
					]
				}
			}
		},
		{
			"displayName": "PUT /org/{orgId}/project/{projectId}/move",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Move Project To A Different Organization"
					]
				}
			}
		},
		{
			"displayName": "Org ID",
			"name": "orgId",
			"required": true,
			"description": "The organization ID to which the project belongs. The API_KEY must have group admin permissions. If the project is moved to a new group, a personal level API key is needed.",
			"default": "4a18d42f-0706-4ad0-b127-24078731fbed",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Move Project To A Different Organization"
					]
				}
			}
		},
		{
			"displayName": "Project ID",
			"name": "projectId",
			"required": true,
			"description": "The project ID.",
			"default": "463c1ee5-31bc-428c-b451-b79a3270db08",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Move Project To A Different Organization"
					]
				}
			}
		},
		{
			"displayName": "Target Org ID",
			"name": "targetOrgId",
			"type": "string",
			"default": "",
			"description": "The ID of the organization that the project should be moved to. The API_KEY must have group admin permissions. If the project is moved to a new group, a personal level API key is needed.",
			"routing": {
				"send": {
					"property": "targetOrgId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Move Project To A Different Organization"
					]
				}
			}
		},
		{
			"displayName": "DELETE /org/{orgId}/project/{projectId}/settings",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Delete Project Settings"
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
						"Projects"
					],
					"operation": [
						"Delete Project Settings"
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
						"Projects"
					],
					"operation": [
						"Delete Project Settings"
					]
				}
			}
		},
		{
			"displayName": "GET /org/{orgId}/project/{projectId}/settings",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"List Project Settings"
					]
				}
			}
		},
		{
			"displayName": "Org ID",
			"name": "orgId",
			"required": true,
			"description": "The organization ID to which the project belongs. The API_KEY must have access to this organization.",
			"default": "4a18d42f-0706-4ad0-b127-24078731fbed",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"List Project Settings"
					]
				}
			}
		},
		{
			"displayName": "Project ID",
			"name": "projectId",
			"required": true,
			"description": "The project ID",
			"default": "463c1ee5-31bc-428c-b451-b79a3270db08",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"List Project Settings"
					]
				}
			}
		},
		{
			"displayName": "PUT /org/{orgId}/project/{projectId}/settings",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Update Project Settings"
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
						"Projects"
					],
					"operation": [
						"Update Project Settings"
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
						"Projects"
					],
					"operation": [
						"Update Project Settings"
					]
				}
			}
		},
		{
			"displayName": "Auto Dep Upgrade Enabled",
			"name": "autoDepUpgradeEnabled",
			"type": "boolean",
			"default": true,
			"description": "If set to `true`, Snyk will raise dependency upgrade PRs automatically.",
			"routing": {
				"send": {
					"property": "autoDepUpgradeEnabled",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Update Project Settings"
					]
				}
			}
		},
		{
			"displayName": "Auto Dep Upgrade Ignored Dependencies",
			"name": "autoDepUpgradeIgnoredDependencies",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "An array of comma-separated strings with names of dependencies you wish Snyk to ignore to upgrade.",
			"routing": {
				"send": {
					"property": "autoDepUpgradeIgnoredDependencies",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Update Project Settings"
					]
				}
			}
		},
		{
			"displayName": "Auto Dep Upgrade Limit",
			"name": "autoDepUpgradeLimit",
			"type": "number",
			"default": 0,
			"description": "The limit on auto dependency upgrade PRs.",
			"routing": {
				"send": {
					"property": "autoDepUpgradeLimit",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Update Project Settings"
					]
				}
			}
		},
		{
			"displayName": "Auto Dep Upgrade Min Age",
			"name": "autoDepUpgradeMinAge",
			"type": "number",
			"default": 0,
			"description": "The age (in days) that an automatic dependency check is valid for",
			"routing": {
				"send": {
					"property": "autoDepUpgradeMinAge",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Update Project Settings"
					]
				}
			}
		},
		{
			"displayName": "Auto Remediation Prs",
			"name": "autoRemediationPrs",
			"type": "json",
			"default": "{}",
			"description": "Defines automatic remediation policies",
			"routing": {
				"send": {
					"property": "autoRemediationPrs",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Update Project Settings"
					]
				}
			}
		},
		{
			"displayName": "Pull Request Assignment",
			"name": "pullRequestAssignment",
			"type": "json",
			"default": "{\n  \"assignees\": [\n    null\n  ]\n}",
			"description": "assign Snyk pull requests",
			"routing": {
				"send": {
					"property": "pullRequestAssignment",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Update Project Settings"
					]
				}
			}
		},
		{
			"displayName": "Pull Request Fail On Any Vulns",
			"name": "pullRequestFailOnAnyVulns",
			"type": "boolean",
			"default": true,
			"description": "If set to `true`, fail Snyk Test if the repo has any vulnerabilities. Otherwise, fail only when the PR is adding a vulnerable dependency.",
			"routing": {
				"send": {
					"property": "pullRequestFailOnAnyVulns",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Update Project Settings"
					]
				}
			}
		},
		{
			"displayName": "Pull Request Fail Only For High Severity",
			"name": "pullRequestFailOnlyForHighSeverity",
			"type": "boolean",
			"default": true,
			"description": "If set to `true`, fail Snyk Test only for high and critical severity vulnerabilities",
			"routing": {
				"send": {
					"property": "pullRequestFailOnlyForHighSeverity",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Update Project Settings"
					]
				}
			}
		},
		{
			"displayName": "Pull Request Test Enabled",
			"name": "pullRequestTestEnabled",
			"type": "boolean",
			"default": true,
			"description": "If set to `true`, Snyk Test checks PRs for vulnerabilities.:cq",
			"routing": {
				"send": {
					"property": "pullRequestTestEnabled",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Update Project Settings"
					]
				}
			}
		},
		{
			"displayName": "POST /org/{orgId}/project/{projectId}/tags",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Add A Tag To A Project"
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
						"Projects"
					],
					"operation": [
						"Add A Tag To A Project"
					]
				}
			}
		},
		{
			"displayName": "Project ID",
			"name": "projectId",
			"required": true,
			"description": "The project ID to apply the tag to",
			"default": "6d5813be-7e6d-4ab8-80c2-1e3e2a454545",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Add A Tag To A Project"
					]
				}
			}
		},
		{
			"displayName": "Key",
			"name": "key",
			"type": "string",
			"default": "",
			"description": "Alphanumeric including - and _ with a limit of 30 characters",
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
						"Projects"
					],
					"operation": [
						"Add A Tag To A Project"
					]
				}
			}
		},
		{
			"displayName": "Value",
			"name": "value",
			"type": "string",
			"default": "",
			"description": "Alphanumeric including - and _ with a limit of 50 characters",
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
						"Projects"
					],
					"operation": [
						"Add A Tag To A Project"
					]
				}
			}
		},
		{
			"displayName": "POST /org/{orgId}/project/{projectId}/tags/remove",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Remove A Tag From A Project"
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
						"Projects"
					],
					"operation": [
						"Remove A Tag From A Project"
					]
				}
			}
		},
		{
			"displayName": "Project ID",
			"name": "projectId",
			"required": true,
			"description": "The project ID to remove a tag from",
			"default": "6d5813be-7e6d-4ab8-80c2-1e3e2a454545",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Remove A Tag From A Project"
					]
				}
			}
		},
		{
			"displayName": "Key",
			"name": "key",
			"type": "string",
			"default": "",
			"description": "Alphanumeric including - and _ with a limit of 30 characters",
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
						"Projects"
					],
					"operation": [
						"Remove A Tag From A Project"
					]
				}
			}
		},
		{
			"displayName": "Value",
			"name": "value",
			"type": "string",
			"default": "",
			"description": "Alphanumeric including - and _ with a limit of 50 characters",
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
						"Projects"
					],
					"operation": [
						"Remove A Tag From A Project"
					]
				}
			}
		},
		{
			"displayName": "POST /org/{orgId}/projects",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"List All Projects"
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
						"Projects"
					],
					"operation": [
						"List All Projects"
					]
				}
			}
		},
		{
			"displayName": "Filters",
			"name": "filters",
			"type": "json",
			"default": "{\n  \"attributes\": {\n    \"criticality\": [\n      null\n    ],\n    \"environment\": [\n      null\n    ],\n    \"lifecycle\": [\n      null\n    ]\n  },\n  \"tags\": {\n    \"includes\": [\n      null\n    ]\n  }\n}",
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
						"Projects"
					],
					"operation": [
						"List All Projects"
					]
				}
			}
		},
];
