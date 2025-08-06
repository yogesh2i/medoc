# Medoc - Sample Logistics Management System

A comprehensive backend API system for managing biological sample collection between hospitals and laboratories. Built with Node.js, TypeScript, Express.js, and MongoDB to streamline the sample collection lifecycle from scheduling to delivery.

## Overview

Medoc addresses the critical need for efficient sample logistics in healthcare by providing:

- **Streamlined Operations**: Manage sample collection workflow from hospitals to labs
- **Agent Management**: Track field agents operating in low-connectivity areas
- **Real-time Tracking**: Monitor sample status throughout the collection process
- **Hospital Integration**: Connect multiple hospitals and clinics to the system
- **Scalable Architecture**: Built to handle operations across multiple cities and regions

## Features

### Core Functionality
- **Sample Management**: Add, manage, mark samples
- **Agent Operations**: Fetch assigned samples for field agents
- **Hospital Integration**: Manage hospital information and sample requests

### Technical Features
- **Type Safety**: Full TypeScript implementation with strict typing
- **MVC Architecture**: Clean separation of concerns with controllers, services, and models
- **Database Relations**: Proper entity relationships between samples, hospitals, and agents
- **RESTful API**: Standard REST endpoints with consistent response format

## Tech Stack

- **Runtime**: Node.js
- **Language**: TypeScript
- **Framework**: Express.js
- **Database**: MongoDB with Mongoose
- **Architecture**: MVC (Model-View-Controller)


## API Endpoints

### Sample Management

| Method | Endpoint | Description |
|--------|----------|-------------|
| `POST` | `/api/samples` | Create a new sample |
| `GET` | `/api/samples` | Get all samples (with filters) |
| `GET` | `/api/samples/:sampleId` | Get sample by ID |
| `PUT` | `/api/samples/:sampleId/collect` | Mark sample as collected |
| `GET` | `/api/samples/agent/:agentId` | Get samples assigned to agent |

### Hospital Management

| Method | Endpoint | Description |
|--------|----------|-------------|
| `POST` | `/api/hospitals` | Create hospital |
| `GET` | `/api/hospitals` | Get all hospitals |
| `GET` | `/api/hospitals/:id` | Get hospital by ID |

### Agent Management

| Method | Endpoint | Description |
|--------|----------|-------------|
| `POST` | `/api/agents` | Create agent |
| `GET` | `/api/agents` | Get all agents |
| `GET` | `/api/agents/:id` | Get agent by ID |

