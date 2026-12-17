# Calvary Covenant Center - Website Guide

Welcome to the codebase for the Calvary Covenant Center Website (covering both Shalom and Nazareth churches).

This is a **static website** built with plain HTML, CSS, and a tiny bit of JavaScript. It is designed to be fast, secure, and incredibly easy to maintain. There is no database, no login system, and no complex framework to update.

---

### 1. Folder Structure

Here is how the files are organized:

```text
church-site/
|--- index.html                                  # Homepage
|--- privacy.html                                # Privacy Policy
|--- README.md                                   # This file
|
|--- assets/                                     # All styling, scripts, and images
|    |--- css/style.css                          # Main design system & styles
|    |--- js/main.js                             # Mobile menu & footer year script
|    |--- img/                                   # Put church photos here (hero.jpg, etc.)
|
|--- about/                                      # About pages (story, mission, leadership, etc.)
|--- connect/                                    # Connect pages (prayer, volunteer, contact, etc.)
|--- events/                                     # Calender and registration
|--- give/                                       # Giving info (M-Pesa Paybill)
|--- ministries/                                 # Children, youth, bible study, etc.
|--- resources/                                  # Blog / devotionals and downloads
|--- sermons/                                    # Audio/video archive
|--- visit/                                      # Service times, location, what to expect