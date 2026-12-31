# companyGPT: Agenten aus den Tutorials

Die Agenten, die in den Videos und Tutorials auf [docs.company-gpt.com](https://docs.company-gpt.com/de/tutorials/) zu sehen sind. Übernehmen Sie sie, um ein Tutorial mit demselben Agenten nachzumachen. Alle Beispiele sind erfunden. [English version below](#companygpt-agents-from-the-tutorials)

| Agent | Datei | Braucht | Zu sehen in |
|---|---|---|---|
| Muster: M365-Assistent | [de-m365-assistant](agents/de-m365-assistant.md) | companyM365 | zum Ausprobieren, die Videos zeigen DemoGPT: [E-Mails zusammenfassen](https://docs.company-gpt.com/de/tutorials/microsoft-365/postfach-im-chat/), [Angebot prüfen](https://docs.company-gpt.com/de/tutorials/microsoft-365/angebot-pruefen/), [Termin vorbereiten](https://docs.company-gpt.com/de/tutorials/microsoft-365/termin-vorbereiten/) |
| Muster: Office-Assistent | [de-office-assistant](agents/de-office-assistant.md) | companyFILES | [Dokumente erstellen](https://docs.company-gpt.com/de/company-gpt/addons/companyfiles/dokumente-erstellen/) |
| Muster: Folien-Assistent | [de-slide-assistant](agents/de-slide-assistant.md) | companyFILES, eine Vorlage `muster-folienmaster` | [Marketing-Bibliothek](https://docs.company-gpt.com/de/company-gpt/addons/companyfiles/marketing-bibliothek/) |
| Muster: Reise-Assistent | [de-travel-assistant](agents/de-travel-assistant.md) | companyRAG, eine eigene Sammlung | [companyRAG in companyGPT](https://docs.company-gpt.com/de/company-gpt/addons/companyrag/in-companygpt/) |
| Muster: Datei-Assistent | [de-file-assistant](agents/de-file-assistant.md) | die Dateisuche | [Projekte](https://docs.company-gpt.com/de/company-gpt/projekte/) |
| Muster: Assistent | [de-project-assistant](agents/de-project-assistant.md) | den Skill `de-create-skill` aus der [companygpt-library](https://github.com/innFactory-AI/companygpt-library) | [Vom Chat zum Skill](https://docs.company-gpt.com/de/tutorials/chat/vom-chat-zum-skill/) |

Nennt ein Tutorial keinen besonderen Agenten, nutzt es den Standard-Agenten. Einen vergleichbaren finden Sie in der [companygpt-library](https://github.com/innFactory-AI/companygpt-library/blob/main/agents/de-companygpt.md).

## Übernehmen

**Für alle, als Administrator:** In companyADMIN unter [Bibliotheks-Sync](https://docs.company-gpt.com/de/company-gpt/addons/companyadmin/library-sync/) das Repository `innFactory-AI/companygpt-tutorial-agents` hinzufügen, Branch `main`, Struktur: Typ **Agent**, Pfad `agents`. Ein Token ist nicht nötig. Brauchen Sie nur einzelne Agenten, nehmen Sie die anderen in der Vorschau heraus.

**Nur für sich:** In companyGPT einen Agenten erstellen, Name und Beschreibung übernehmen, den Text unter dem zweiten `---` als Anweisungen einfügen und unter Tools den genannten MCP-Server hinzufügen oder die Dateisuche einschalten.

**Danach anpassen:**

- Im Reise-Assistenten `{{COLLECTION}}` durch den Namen Ihrer Sammlung ersetzen.
- Im M365-Assistenten den Satz zur Muster GmbH löschen, im Folien-Assistenten den Namen Ihrer Vorlage eintragen.
- Heißt ein MCP-Server bei Ihnen anders, wählen Sie ihn im Agenten neu aus.

# companyGPT: agents from the tutorials

The agents shown in the videos and tutorials on [docs.company-gpt.com](https://docs.company-gpt.com/en/tutorials/). Take them over to follow a tutorial with the same agent. All examples are invented.

| Agent | File | Needs | Shown in |
|---|---|---|---|
| Sample: M365 assistant | [en-m365-assistant](agents/en-m365-assistant.md) | companyM365 | to try out, the videos use DemoGPT: [Summarise emails](https://docs.company-gpt.com/en/tutorials/microsoft-365/postfach-im-chat/), [Check a quote](https://docs.company-gpt.com/en/tutorials/microsoft-365/angebot-pruefen/), [Prepare a meeting](https://docs.company-gpt.com/en/tutorials/microsoft-365/termin-vorbereiten/) |
| Sample: Office assistant | [en-office-assistant](agents/en-office-assistant.md) | companyFILES | [Create documents](https://docs.company-gpt.com/en/company-gpt/addons/companyfiles/dokumente-erstellen/) |
| Sample: Slide assistant | [en-slide-assistant](agents/en-slide-assistant.md) | companyFILES, a template `sample-slide-master` | [Marketing library](https://docs.company-gpt.com/en/company-gpt/addons/companyfiles/marketing-bibliothek/) |
| Sample: Travel assistant | [en-travel-assistant](agents/en-travel-assistant.md) | companyRAG, a collection of your own | [companyRAG in companyGPT](https://docs.company-gpt.com/en/company-gpt/addons/companyrag/in-companygpt/) |
| Sample: File assistant | [en-file-assistant](agents/en-file-assistant.md) | file search | [Projects](https://docs.company-gpt.com/en/company-gpt/projekte/) |
| Sample: Assistant | [en-project-assistant](agents/en-project-assistant.md) | the skill `en-create-skill` from the [companygpt-library](https://github.com/innFactory-AI/companygpt-library) | [From chat to skill](https://docs.company-gpt.com/en/tutorials/chat/vom-chat-zum-skill/) |

If a tutorial names no special agent, it uses the default agent. You can find a comparable one in the [companygpt-library](https://github.com/innFactory-AI/companygpt-library/blob/main/agents/en-companygpt.md).

## Take them over

**For everyone, as an administrator:** in companyADMIN, open [Library Sync](https://docs.company-gpt.com/en/company-gpt/addons/companyadmin/library-sync/) and add the repository `innFactory-AI/companygpt-tutorial-agents`, branch `main`, structure: type **Agent**, path `agents`. No token is needed. If you only need some of the agents, remove the others in the preview.

**Just for yourself:** create an agent in companyGPT, copy the name and description, paste the text below the second `---` as the instructions and add the MCP server listed above under Tools, or switch on file search.

**Then adjust:**

- In the travel assistant, replace `{{COLLECTION}}` with the name of your collection.
- In the M365 assistant, delete the sentence about Sample Ltd; in the slide assistant, enter the name of your template.
- If an MCP server has a different name in your environment, select it again in the agent.
