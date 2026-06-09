import type { INodeProperties } from 'n8n-workflow';

export const integrationsDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Integrations"
					]
				}
			},
			"options": [
				{
					"name": "List",
					"value": "List",
					"action": "List",
					"description": "List",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/org/{{$parameter[\"orgId\"]}}/integrations"
						}
					}
				},
				{
					"name": "Add New Integration",
					"value": "Add New Integration",
					"action": "Add new integration",
					"description": "Add new integration for given organization.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/org/{{$parameter[\"orgId\"]}}/integrations"
						}
					}
				},
				{
					"name": "Update Existing Integration",
					"value": "Update Existing Integration",
					"action": "Update existing integration",
					"description": "+ Update integration's credentials for given organization. Integration must be **not brokered**\n\n+ Enable or disable brokered integration for given organization. *Credentials required for disabling brokered integration*\n\nExamples in right section:\n\n1. Set up a broker for an existing integration\n\n2. Update credentials for an existing non-brokered integration\n\n3. Disable broker for an existing integration",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/org/{{$parameter[\"orgId\"]}}/integrations/{{$parameter[\"integrationId\"]}}"
						}
					}
				},
				{
					"name": "Delete Credentials",
					"value": "Delete Credentials",
					"action": "Delete credentials",
					"description": "Removes any credentials set for this integration. If this is a brokered connection the operation will have no effect.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/org/{{$parameter[\"orgId\"]}}/integrations/{{$parameter[\"integrationId\"]}}/authentication"
						}
					}
				},
				{
					"name": "Provision New Broker Token",
					"value": "Provision New Broker Token",
					"action": "Provision new broker token",
					"description": "Issue a new and unique provisional broker token for the brokered integration.\n\nUsed for zero down-time token rotation with the Snyk Broker. Once provisioned, the token can be used to initialize a new broker client before using the switch API to update the token in use by the integration.\n\nThe new provisional token will fail to be created if the integration, or any other integration in the same group, already has one provisioned.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/org/{{$parameter[\"orgId\"]}}/integrations/{{$parameter[\"integrationId\"]}}/authentication/provision-token"
						}
					}
				},
				{
					"name": "Switch Between Broker Tokens",
					"value": "Switch Between Broker Tokens",
					"action": "Switch between broker tokens",
					"description": "Switch the existing broker token with the provisioned token for this integration and any other in the same group.\nOnly perform this action when you have a Broker client running with the provisioned token.\nThis action will fail if there is no token provisioned for this integration or any integration in the same group.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/org/{{$parameter[\"orgId\"]}}/integrations/{{$parameter[\"integrationId\"]}}/authentication/switch-token"
						}
					}
				},
				{
					"name": "Clone An Integration With Settings And Credentials",
					"value": "Clone An Integration With Settings And Credentials",
					"action": "Clone an integration (with settings and credentials)",
					"description": "Clone an integration, including all of its settings and credentials from one organization to another organization in the same group.\nThis API supports both brokered and non-brokered integrations.\n\nUse this API for when you want to share a Broker token between several Snyk organizations (integrations).",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/org/{{$parameter[\"orgId\"]}}/integrations/{{$parameter[\"integrationId\"]}}/clone"
						}
					}
				},
				{
					"name": "Retrieve",
					"value": "Retrieve",
					"action": "Retrieve",
					"description": "Retrieve",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/org/{{$parameter[\"orgId\"]}}/integrations/{{$parameter[\"integrationId\"]}}/settings"
						}
					}
				},
				{
					"name": "Update",
					"value": "Update",
					"action": "Update",
					"description": "Update",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/org/{{$parameter[\"orgId\"]}}/integrations/{{$parameter[\"integrationId\"]}}/settings"
						}
					}
				},
				{
					"name": "Get Existing Integration By Type",
					"value": "Get Existing Integration By Type",
					"action": "Get existing integration by type",
					"description": "Get existing integration by type",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/org/{{$parameter[\"orgId\"]}}/integrations/{{$parameter[\"type\"]}}"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /org/{orgId}/integrations",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Integrations"
					],
					"operation": [
						"List"
					]
				}
			}
		},
		{
			"displayName": "Org ID",
			"name": "orgId",
			"required": true,
			"description": "The organization public ID. The `API_KEY` must have admin access to this organization.",
			"default": "4a18d42f-0706-4ad0-b127-24078731fbed",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Integrations"
					],
					"operation": [
						"List"
					]
				}
			}
		},
		{
			"displayName": "POST /org/{orgId}/integrations",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Integrations"
					],
					"operation": [
						"Add New Integration"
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
						"Integrations"
					],
					"operation": [
						"Add New Integration"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Credentials",
			"name": "credentials",
			"type": "json",
			"default": "{\n  \"AcrCredentials\": {}\n}",
			"description": "credentials for given integration",
			"routing": {
				"send": {
					"property": "credentials",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Integrations"
					],
					"operation": [
						"Add New Integration"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Type",
			"name": "type",
			"type": "options",
			"default": "acr",
			"description": "integration type",
			"options": [
				{
					"name": "Acr",
					"value": "acr"
				},
				{
					"name": "Artifactory Cr",
					"value": "artifactory-cr"
				},
				{
					"name": "Azure Repos",
					"value": "azure-repos"
				},
				{
					"name": "Bitbucket Cloud",
					"value": "bitbucket-cloud"
				},
				{
					"name": "Bitbucket Server",
					"value": "bitbucket-server"
				},
				{
					"name": "Digitalocean Cr",
					"value": "digitalocean-cr"
				},
				{
					"name": "Docker Hub",
					"value": "docker-hub"
				},
				{
					"name": "Ecr",
					"value": "ecr"
				},
				{
					"name": "Gcr",
					"value": "gcr"
				},
				{
					"name": "Github",
					"value": "github"
				},
				{
					"name": "Github Cr",
					"value": "github-cr"
				},
				{
					"name": "Github Enterprise",
					"value": "github-enterprise"
				},
				{
					"name": "Gitlab",
					"value": "gitlab"
				},
				{
					"name": "Gitlab Cr",
					"value": "gitlab-cr"
				},
				{
					"name": "Google Artifact Cr",
					"value": "google-artifact-cr"
				},
				{
					"name": "Harbor Cr",
					"value": "harbor-cr"
				},
				{
					"name": "Nexus Cr",
					"value": "nexus-cr"
				},
				{
					"name": "Quay Cr",
					"value": "quay-cr"
				}
			],
			"routing": {
				"send": {
					"property": "type",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Integrations"
					],
					"operation": [
						"Add New Integration"
					]
				}
			}
		},
		{
			"displayName": "PUT /org/{orgId}/integrations/{integrationId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Integrations"
					],
					"operation": [
						"Update Existing Integration"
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
						"Integrations"
					],
					"operation": [
						"Update Existing Integration"
					]
				}
			}
		},
		{
			"displayName": "Integration ID",
			"name": "integrationId",
			"required": true,
			"description": "The unique identifier for the configured integration. This can be found on the [Integration page in the Settings area](https://app.snyk.io/manage/integrations) for all integrations that have been configured.",
			"default": "9a3e5d90-b782-468a-a042-9a2073736f0b",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Integrations"
					],
					"operation": [
						"Update Existing Integration"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Broker",
			"name": "broker",
			"type": "json",
			"default": "{}",
			"description": "brokered integration settings",
			"routing": {
				"send": {
					"property": "broker",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Integrations"
					],
					"operation": [
						"Update Existing Integration"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Type",
			"name": "type",
			"type": "options",
			"default": "acr",
			"description": "integration type",
			"options": [
				{
					"name": "Acr",
					"value": "acr"
				},
				{
					"name": "Artifactory Cr",
					"value": "artifactory-cr"
				},
				{
					"name": "Azure Repos",
					"value": "azure-repos"
				},
				{
					"name": "Bitbucket Cloud",
					"value": "bitbucket-cloud"
				},
				{
					"name": "Bitbucket Server",
					"value": "bitbucket-server"
				},
				{
					"name": "Digitalocean Cr",
					"value": "digitalocean-cr"
				},
				{
					"name": "Docker Hub",
					"value": "docker-hub"
				},
				{
					"name": "Ecr",
					"value": "ecr"
				},
				{
					"name": "Gcr",
					"value": "gcr"
				},
				{
					"name": "Github",
					"value": "github"
				},
				{
					"name": "Github Cr",
					"value": "github-cr"
				},
				{
					"name": "Github Enterprise",
					"value": "github-enterprise"
				},
				{
					"name": "Gitlab",
					"value": "gitlab"
				},
				{
					"name": "Gitlab Cr",
					"value": "gitlab-cr"
				},
				{
					"name": "Google Artifact Cr",
					"value": "google-artifact-cr"
				},
				{
					"name": "Harbor Cr",
					"value": "harbor-cr"
				},
				{
					"name": "Nexus Cr",
					"value": "nexus-cr"
				},
				{
					"name": "Quay Cr",
					"value": "quay-cr"
				}
			],
			"routing": {
				"send": {
					"property": "type",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Integrations"
					],
					"operation": [
						"Update Existing Integration"
					]
				}
			}
		},
		{
			"displayName": "DELETE /org/{orgId}/integrations/{integrationId}/authentication",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Integrations"
					],
					"operation": [
						"Delete Credentials"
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
						"Integrations"
					],
					"operation": [
						"Delete Credentials"
					]
				}
			}
		},
		{
			"displayName": "Integration ID",
			"name": "integrationId",
			"required": true,
			"description": "The integration ID.",
			"default": "4a18d42f-0706-4ad0-b127-24078731fbed",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Integrations"
					],
					"operation": [
						"Delete Credentials"
					]
				}
			}
		},
		{
			"displayName": "POST /org/{orgId}/integrations/{integrationId}/authentication/provision-token",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Integrations"
					],
					"operation": [
						"Provision New Broker Token"
					]
				}
			}
		},
		{
			"displayName": "Org ID",
			"name": "orgId",
			"required": true,
			"description": "The `API_KEY` must have access to this organization.",
			"default": "4a18d42f-0706-4ad0-b127-24078731fbed",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Integrations"
					],
					"operation": [
						"Provision New Broker Token"
					]
				}
			}
		},
		{
			"displayName": "Integration ID",
			"name": "integrationId",
			"required": true,
			"description": "",
			"default": "4a18d42f-0706-4ad0-b127-24078731fbed",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Integrations"
					],
					"operation": [
						"Provision New Broker Token"
					]
				}
			}
		},
		{
			"displayName": "POST /org/{orgId}/integrations/{integrationId}/authentication/switch-token",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Integrations"
					],
					"operation": [
						"Switch Between Broker Tokens"
					]
				}
			}
		},
		{
			"displayName": "Org ID",
			"name": "orgId",
			"required": true,
			"description": "The `API_KEY` must have access to this organization.",
			"default": "4a18d42f-0706-4ad0-b127-24078731fbed",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Integrations"
					],
					"operation": [
						"Switch Between Broker Tokens"
					]
				}
			}
		},
		{
			"displayName": "Integration ID",
			"name": "integrationId",
			"required": true,
			"description": "",
			"default": "4a18d42f-0706-4ad0-b127-24078731fbed",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Integrations"
					],
					"operation": [
						"Switch Between Broker Tokens"
					]
				}
			}
		},
		{
			"displayName": "POST /org/{orgId}/integrations/{integrationId}/clone",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Integrations"
					],
					"operation": [
						"Clone An Integration With Settings And Credentials"
					]
				}
			}
		},
		{
			"displayName": "Org ID",
			"name": "orgId",
			"required": true,
			"description": "Source organization public ID to clone integration settings from. The `API_KEY` must have access to this organization.",
			"default": "4a18d42f-0706-4ad0-b127-24078731fbed",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Integrations"
					],
					"operation": [
						"Clone An Integration With Settings And Credentials"
					]
				}
			}
		},
		{
			"displayName": "Integration ID",
			"name": "integrationId",
			"required": true,
			"description": "Source integration public ID to clone.",
			"default": "4a18d42f-0706-4ad0-b127-24078731fbed",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Integrations"
					],
					"operation": [
						"Clone An Integration With Settings And Credentials"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Destination Org Public ID",
			"name": "destinationOrgPublicId",
			"type": "string",
			"default": "",
			"description": "The organization public ID. The `API_KEY` must have access to this organization.",
			"routing": {
				"send": {
					"property": "destinationOrgPublicId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Integrations"
					],
					"operation": [
						"Clone An Integration With Settings And Credentials"
					]
				}
			}
		},
		{
			"displayName": "GET /org/{orgId}/integrations/{integrationId}/settings",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Integrations"
					],
					"operation": [
						"Retrieve"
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
						"Integrations"
					],
					"operation": [
						"Retrieve"
					]
				}
			}
		},
		{
			"displayName": "Integration ID",
			"name": "integrationId",
			"required": true,
			"description": "The unique identifier for the configured integration. This can be found on the [Integration page in the Settings area](https://app.snyk.io/manage/integrations) for all integrations that have been configured.",
			"default": "9a3e5d90-b782-468a-a042-9a2073736f0b",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Integrations"
					],
					"operation": [
						"Retrieve"
					]
				}
			}
		},
		{
			"displayName": "PUT /org/{orgId}/integrations/{integrationId}/settings",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Integrations"
					],
					"operation": [
						"Update"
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
						"Integrations"
					],
					"operation": [
						"Update"
					]
				}
			}
		},
		{
			"displayName": "Integration ID",
			"name": "integrationId",
			"required": true,
			"description": "The unique identifier for the configured integration. This can be found on the [Integration page in the Settings area](https://app.snyk.io/manage/integrations) for all integrations that have been configured.",
			"default": "9a3e5d90-b782-468a-a042-9a2073736f0b",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Integrations"
					],
					"operation": [
						"Update"
					]
				}
			}
		},
		{
			"displayName": "Auto Dep Upgrade Enabled",
			"name": "autoDepUpgradeEnabled",
			"type": "boolean",
			"default": true,
			"description": "Defines if the functionality is enabled",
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
						"Integrations"
					],
					"operation": [
						"Update"
					]
				}
			}
		},
		{
			"displayName": "Auto Dep Upgrade Ignored Dependencies",
			"name": "autoDepUpgradeIgnoredDependencies",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "A list of strings defining what dependencies should be ignored",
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
						"Integrations"
					],
					"operation": [
						"Update"
					]
				}
			}
		},
		{
			"displayName": "Auto Dep Upgrade Limit",
			"name": "autoDepUpgradeLimit",
			"type": "number",
			"default": 0,
			"description": "A limit on how many automatic dependency upgrade PRs can be opened simultaneously",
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
						"Integrations"
					],
					"operation": [
						"Update"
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
						"Integrations"
					],
					"operation": [
						"Update"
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
						"Integrations"
					],
					"operation": [
						"Update"
					]
				}
			}
		},
		{
			"displayName": "Dockerfile SCM Enabled",
			"name": "dockerfileSCMEnabled",
			"type": "boolean",
			"default": true,
			"description": "If true, will automatically detect and scan Dockerfiles in your Git repositories, surface base image vulnerabilities and recommend possible fixes",
			"routing": {
				"send": {
					"property": "dockerfileSCMEnabled",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Integrations"
					],
					"operation": [
						"Update"
					]
				}
			}
		},
		{
			"displayName": "Manual Remediation Prs",
			"name": "manualRemediationPrs",
			"type": "json",
			"default": "{}",
			"description": "Defines manual remediation policies",
			"routing": {
				"send": {
					"property": "manualRemediationPrs",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Integrations"
					],
					"operation": [
						"Update"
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
						"Integrations"
					],
					"operation": [
						"Update"
					]
				}
			}
		},
		{
			"displayName": "Pull Request Fail On Any Vulns",
			"name": "pullRequestFailOnAnyVulns",
			"type": "boolean",
			"default": true,
			"description": "If an opened PR should fail to be validated if any vulnerable dependencies have been detected",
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
						"Integrations"
					],
					"operation": [
						"Update"
					]
				}
			}
		},
		{
			"displayName": "Pull Request Fail Only For High Severity",
			"name": "pullRequestFailOnlyForHighSeverity",
			"type": "boolean",
			"default": true,
			"description": "If an opened PR only should fail its validation if any dependencies are marked as being of high severity",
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
						"Integrations"
					],
					"operation": [
						"Update"
					]
				}
			}
		},
		{
			"displayName": "Pull Request Test Enabled",
			"name": "pullRequestTestEnabled",
			"type": "boolean",
			"default": true,
			"description": "If opened PRs should be tested",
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
						"Integrations"
					],
					"operation": [
						"Update"
					]
				}
			}
		},
		{
			"displayName": "GET /org/{orgId}/integrations/{type}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Integrations"
					],
					"operation": [
						"Get Existing Integration By Type"
					]
				}
			}
		},
		{
			"displayName": "Org ID",
			"name": "orgId",
			"required": true,
			"description": "The `API_KEY` must have admin access to this organization.",
			"default": "4a18d42f-0706-4ad0-b127-24078731fbed",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Integrations"
					],
					"operation": [
						"Get Existing Integration By Type"
					]
				}
			}
		},
		{
			"displayName": "Type",
			"name": "type",
			"required": true,
			"description": "Integration type.",
			"default": "github",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Integrations"
					],
					"operation": [
						"Get Existing Integration By Type"
					]
				}
			}
		},
];
