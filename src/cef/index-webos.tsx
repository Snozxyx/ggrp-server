// webOS TV specific initialization and utilities
import * as React from "react"
import { render } from "react-dom"

import "regenerator-runtime/runtime"
import "./modules/dev.mode"
import "./modules/custom.event"
import "./modules/socket.io"
import { App } from "./App"
import "./sound"

import "./style.sass"

// webOS TV specific polyfills and utilities
declare global {
    interface Window {
        webOSTV?: {
            platform?: {
                tv?: boolean;
            };
            service?: {
                request?: (service: string, options: any) => void;
            };
        };
        PalmServiceBridge?: any;
    }
}

// webOS TV remote control handling
class WebOSRemoteHandler {
    private focusableElements: HTMLElement[] = [];
    private currentFocusIndex: number = 0;

    constructor() {
        this.initializeRemoteControl();
        this.setupKeyNavigation();
    }

    private initializeRemoteControl() {
        // Find all focusable elements
        this.updateFocusableElements();
        
        // Set initial focus
        if (this.focusableElements.length > 0) {
            this.focusableElements[0].focus();
        }
    }

    private updateFocusableElements() {
        const selector = 'button, [tabindex]:not([tabindex="-1"]), input, select, textarea, a[href], .clickable';
        this.focusableElements = Array.from(document.querySelectorAll(selector)) as HTMLElement[];
    }

    private setupKeyNavigation() {
        document.addEventListener('keydown', (event) => {
            switch (event.keyCode) {
                case 37: // Left arrow
                    event.preventDefault();
                    this.navigateLeft();
                    break;
                case 38: // Up arrow
                    event.preventDefault();
                    this.navigateUp();
                    break;
                case 39: // Right arrow
                    event.preventDefault();
                    this.navigateRight();
                    break;
                case 40: // Down arrow
                    event.preventDefault();
                    this.navigateDown();
                    break;
                case 13: // Enter/OK
                    event.preventDefault();
                    this.activateCurrentElement();
                    break;
                case 461: // webOS Back button
                    event.preventDefault();
                    this.handleBack();
                    break;
            }
        });
    }

    private navigateLeft() {
        this.moveFocus(-1);
    }

    private navigateRight() {
        this.moveFocus(1);
    }

    private navigateUp() {
        this.moveFocus(-1);
    }

    private navigateDown() {
        this.moveFocus(1);
    }

    private moveFocus(direction: number) {
        this.updateFocusableElements();
        if (this.focusableElements.length === 0) return;

        this.currentFocusIndex = (this.currentFocusIndex + direction + this.focusableElements.length) % this.focusableElements.length;
        this.focusableElements[this.currentFocusIndex].focus();
    }

    private activateCurrentElement() {
        const currentElement = this.focusableElements[this.currentFocusIndex];
        if (currentElement) {
            currentElement.click();
        }
    }

    private handleBack() {
        // Handle webOS back button - could close app or navigate back
        if (window.history.length > 1) {
            window.history.back();
        }
    }
}

// webOS TV service utilities
class WebOSServices {
    static closeApp() {
        if (window.webOSTV?.service) {
            window.webOSTV.service.request('luna://com.webos.applicationManager', {
                method: 'close',
                parameters: {
                    id: 'com.ggrp.server'
                }
            });
        }
    }

    static getDeviceInfo(): Promise<any> {
        return new Promise((resolve) => {
            if (window.webOSTV?.service) {
                window.webOSTV.service.request('luna://com.webos.service.tv.systemproperty', {
                    method: 'getSystemInfo',
                    parameters: {},
                    onComplete: (result: any) => {
                        resolve(result);
                    }
                });
            } else {
                resolve({ modelName: 'webOS TV Simulator' });
            }
        });
    }
}

// Initialize webOS-specific features
const initializeWebOS = () => {
    // Check if running on webOS TV
    const isWebOSTV = window.webOSTV?.platform?.tv;
    
    if (isWebOSTV) {
        console.log('Running on webOS TV');
        
        // Initialize remote control handler
        new WebOSRemoteHandler();
        
        // Add webOS-specific CSS class
        document.body.classList.add('webos-tv');
        
        // Prevent context menu on long press
        document.addEventListener('contextmenu', (e) => e.preventDefault());
        
        // Handle app lifecycle
        document.addEventListener('webOSRelaunch', () => {
            console.log('App relaunched');
            window.location.reload();
        });
    } else {
        console.log('Running in browser/simulator mode');
        document.body.classList.add('browser-mode');
    }
};

// Initialize the app
document.addEventListener('DOMContentLoaded', () => {
    initializeWebOS();
    render(<App />, document.getElementById("root"));
});

// Export utilities for use in components
export { WebOSServices, WebOSRemoteHandler };