import type { ReactNode } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { Logo } from '@/components/bits'
import { LEGAL_UPDATED, OPERATOR, legalIncomplete } from '@/lib/legal'
import { supabase } from '@/data/api'

function Shell({ title, children }: { title: string; children: ReactNode }) {
  const nav = useNavigate()
  return (
    <div className="min-h-dvh pb-32 md:pb-16">
      <div className="pt-safe mx-auto max-w-3xl px-5 md:px-10">
        <div className="flex items-center justify-between py-5">
          <button onClick={() => (window.history.length > 1 ? nav(-1) : nav('/'))} className="glass grid h-11 w-11 place-items-center rounded-2xl" aria-label="Zurück">
            <ArrowLeft size={18} />
          </button>
          <Logo className="text-3xl" />
        </div>
        <h1 className="h-display mb-6 mt-4 text-6xl">{title}</h1>
        {legalIncomplete() && (
          <p className="mb-6 rounded-2xl border border-blaze/30 bg-blaze/10 p-4 text-sm text-blaze">
            Platzhalter: Die Angaben zum Betreiber sind noch nicht ausgefüllt.
          </p>
        )}
        <div className="legal space-y-4 text-[15px] leading-relaxed text-white/70 [&_a]:text-lime [&_a]:underline [&_b]:text-white [&_strong]:text-white [&_h2]:mt-8 [&_h2]:font-display [&_h2]:text-2xl [&_h2]:tracking-wide [&_h2]:text-white [&_h3]:mt-4 [&_h3]:font-bold [&_h3]:text-white [&_li]:ml-5 [&_li]:list-disc">
          {children}
        </div>
        <div className="mt-10 flex gap-5 text-xs text-white/40">
          <Link to="/impressum" className="hover:text-lime">Impressum</Link>
          <Link to="/datenschutz" className="hover:text-lime">Datenschutz</Link>
        </div>
      </div>
    </div>
  )
}

const Address = () => (
  <p>
    {OPERATOR.name}
    <br />
    {OPERATOR.street}
    <br />
    {OPERATOR.city}
    <br />
    {OPERATOR.country}
  </p>
)

export function Impressum() {
  return (
    <Shell title="Impressum">
      <h2>Angaben gemäß § 5 DDG</h2>
      <Address />
      <h2>Kontakt</h2>
      <p>
        E-Mail: {OPERATOR.email}
        {OPERATOR.phone && (
          <>
            <br />
            Telefon: {OPERATOR.phone}
          </>
        )}
      </p>
      <h2>Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV</h2>
      <Address />
      <h2>Haftung für Inhalte</h2>
      <p>
        IRONLOG ist ein Hilfsmittel zum Protokollieren von Training und Ernährung. Die angezeigten Werte (z. B. Kalorienbedarf, geschätztes 1RM, Nährwerte aus Open Food Facts) sind Richtwerte ohne Gewähr und ersetzen keine
        ärztliche oder fachliche Beratung.
      </p>
      <h2>Bildnachweise</h2>
      <p>
        Übungsfotos: <a href="https://github.com/yuhonas/free-exercise-db" target="_blank" rel="noreferrer">Free Exercise DB</a> (Public Domain), farblich bearbeitet. Stimmungsbilder:{' '}
        <a href="https://unsplash.com" target="_blank" rel="noreferrer">Unsplash</a> (Unsplash-Lizenz). Lebensmitteldaten: ©{' '}
        <a href="https://world.openfoodfacts.org" target="_blank" rel="noreferrer">Open Food Facts</a>-Mitwirkende, Open Database License (ODbL).
      </p>
    </Shell>
  )
}

/**
 * Datenschutzerklärung. Allgemeine Abschnitte (ab „Maßgebliche Rechtsgrundlagen“) aus dem
 * kostenlosen Datenschutz-Generator.de von Dr. Thomas Schwenke – der Hinweis unten muss drinbleiben.
 * Die IRONLOG-Abschnitte davor sind eigene Ergänzungen.
 */
export function Datenschutz() {
  const online = !!supabase
  return (
    <Shell title="Datenschutz">
      <p className="text-xs text-white/40">Stand: {LEGAL_UPDATED}</p>
      <p>
        Mit dieser Datenschutzerklärung informieren wir dich darüber, welche personenbezogenen Daten (nachfolgend kurz „Daten“) wir zu welchen Zwecken und in welchem Umfang verarbeiten. Sie gilt für die Web-App
        IRONLOG unter ironlog24.de und ironlog-youssef.pages.dev (nachfolgend „Onlineangebot“). Die verwendeten Personenbezeichnungen gelten für alle Geschlechter.
      </p>

      <h2>Verantwortlicher</h2>
      <Address />
      <p>E-Mail: {OPERATOR.email}</p>
      <p>Ein Datenschutzbeauftragter ist nicht bestellt, da hierzu keine gesetzliche Pflicht besteht.</p>

      <h2>Übersicht der Verarbeitungen</h2>
      <h3>Arten der verarbeiteten Daten</h3>
      <ul>
        <li>Bestandsdaten (z. B. E-Mail-Adresse, Vorname, Benutzer-ID).</li>
        <li>Inhaltsdaten (z. B. Trainings, Pläne, eigene Übungen, hochgeladene Bilder, Avatar).</li>
        <li>Gesundheitsdaten (Körpergewicht, Ernährung und Angaben zur Bedarfsberechnung).</li>
        <li>Kontaktdaten.</li>
        <li>Nutzungsdaten.</li>
        <li>Meta-, Kommunikations- und Verfahrensdaten.</li>
        <li>Protokolldaten.</li>
      </ul>
      <h3>Kategorien betroffener Personen</h3>
      <ul>
        <li>Nutzer.</li>
        <li>Kommunikationspartner.</li>
      </ul>
      <h3>Zwecke der Verarbeitung</h3>
      <ul>
        <li>Bereitstellung der App-Funktionen und Nutzerfreundlichkeit.</li>
        <li>Verwaltung des Nutzerkontos.</li>
        <li>Buddy-Funktionen (Austausch mit Trainingspartnern).</li>
        <li>Kommunikation.</li>
        <li>Sicherheitsmaßnahmen.</li>
        <li>Informationstechnische Infrastruktur.</li>
      </ul>

      <h2>IRONLOG: Welche Daten die App verarbeitet</h2>
      <ul>
        <li><b>Konto:</b> E-Mail-Adresse, Passwort (nur verschlüsselt gespeichert), Vorname.</li>
        <li><b>Trainingsdaten:</b> Trainings, Sätze, Gewichte, Wiederholungen, Pläne, eigene Übungen und hochgeladene Bilder.</li>
        <li><b>Ernährung:</b> Mahlzeiten, Mengen, Ernährungsziele und die Angaben für die Bedarfsberechnung (Alter, Größe, Gewicht, Geschlecht, Aktivität).</li>
        <li><b>Körpergewicht:</b> Datum und Gewicht, wenn du es einträgst.</li>
        <li><b>Avatar:</b> das Aussehen, das du auswählst (Typ, Körperbau, Hautton, Frisur, Haarfarbe, Bart), sowie Level und Proportionen, die sich aus deinen Trainings ergeben.</li>
        <li><b>Buddys:</b> Einladungscode, Freundschaften, Trainings-Zusammenfassungen für deine Buddys und Reaktionen („Respekt“).</li>
      </ul>
      <p>
        Wir verarbeiten diese Daten, um dir die Funktionen von IRONLOG bereitzustellen: Speicherung und Synchronisation deiner Daten auf allen Geräten, Statistiken, Ränge, Avatar und Buddy-Funktionen
        (Art. 6 Abs. 1 S. 1 lit. b) DSGVO). Es gibt <b>keine Werbung, kein Tracking und keine Analyse-Tools</b>.
      </p>

      <h2>Nutzerkonto und Registrierung</h2>
      <p>
        Für die Nutzung von IRONLOG legst du ein Konto mit E-Mail-Adresse, Passwort und Vorname an. Zur Bestätigung erhältst du eine E-Mail mit einem Link; ebenso beim Zurücksetzen des Passworts. Das Passwort wird
        nur verschlüsselt (gehasht) gespeichert. Bei jeder Anmeldung werden technische Daten wie Zeitpunkt und IP-Adresse verarbeitet, um Missbrauch zu verhindern.
      </p>
      <ul>
        <li><b>Rechtsgrundlagen:</b> Vertragserfüllung (Art. 6 Abs. 1 S. 1 lit. b) DSGVO); Sicherheit des Kontos: berechtigte Interessen (Art. 6 Abs. 1 S. 1 lit. f) DSGVO).</li>
        <li><b>Löschung:</b> Du kannst dein Konto jederzeit unter Einstellungen → „Konto löschen“ löschen. Dabei werden das Konto und alle zugehörigen Daten sofort endgültig gelöscht.</li>
      </ul>

      <h2>Gesundheitsdaten</h2>
      <p>
        Körpergewicht, Ernährungsangaben und die Angaben zur Bedarfsberechnung können Rückschlüsse auf deine Gesundheit zulassen und gelten daher als besondere Kategorie personenbezogener Daten. Wir verarbeiten
        sie nur auf Grundlage deiner ausdrücklichen Einwilligung (Art. 9 Abs. 2 lit. a) DSGVO), die du bei der Registrierung erteilst. Den Zeitpunkt der Einwilligung speichern wir als Nachweis (Art. 7 Abs. 1 DSGVO). Die Angaben sind freiwillig – die App funktioniert auch ohne sie.
      </p>
      <p>
        Du kannst die Einwilligung jederzeit mit Wirkung für die Zukunft widerrufen, indem du die Einträge löschst oder dein Konto löschst; eine kurze E-Mail an uns genügt ebenfalls. Gesundheitsdaten werden
        <b> niemals an deine Buddys oder andere Nutzer weitergegeben</b>.
      </p>

      <h2>Buddys, Avatar-Duell und Einladungen</h2>
      <p>Wenn du Buddys hinzufügst, können diese – und nur diese – folgende Angaben von dir sehen:</p>
      <ul>
        <li>deinen Vornamen und seit wann ihr verbunden seid,</li>
        <li>wann du trainiert hast; je nach deiner Einstellung unter „Sichtbarkeit“ zusätzlich Trainingsname, Dauer, Anzahl Sätze, Volumen und persönliche Rekorde,</li>
        <li>dein Avatar-Aussehen, Level und Avatar-Proportionen (unabhängig von der Einstellung „Sichtbarkeit“),</li>
        <li>Reaktionen („Respekt“), die du gibst, sowie gemeinsame Streaks und Wochen-Challenges.</li>
      </ul>
      <p>
        Wer deinen Einladungscode oder Einladungslink kennt, sieht vor dem Annehmen deinen Vornamen. Einzelne Sätze, Körpergewicht und Ernährung bleiben immer privat. Eine Freundschaft kannst du jederzeit beenden;
        danach sieht der ehemalige Buddy keine neuen Daten mehr. Story-Karten (Bilder zum Teilen) werden auf deinem Gerät erzeugt und nur geteilt, wenn du sie selbst weitergibst.
      </p>
      <ul>
        <li><b>Rechtsgrundlage:</b> Vertragserfüllung (Art. 6 Abs. 1 S. 1 lit. b) DSGVO) – die Buddy-Funktion nutzt du freiwillig.</li>
      </ul>

      <h2>Dienstleister</h2>
      <ul>
        <li>
          <b>Cloudflare, Inc.</b> (101 Townsend St, San Francisco, CA 94107, USA) – Hosting und Auslieferung der Website (Cloudflare Pages, weltweites Netzwerk) sowie Verwaltung der Domain (DNS). Dabei werden
          technische Zugriffsdaten (z. B. IP-Adresse, Zeitpunkt, Browser) verarbeitet. Rechtsgrundlage: berechtigte Interessen (Art. 6 Abs. 1 S. 1 lit. f) DSGVO). Die Übermittlung in die USA stützt sich auf das
          EU-US Data Privacy Framework und ergänzend auf Standardvertragsklauseln. Datenschutzerklärung:{' '}
          <a href="https://www.cloudflare.com/de-de/privacypolicy/" target="_blank" rel="noreferrer">cloudflare.com/privacypolicy</a>.
        </li>
        {online && (
          <li>
            <b>Supabase, Inc.</b> (USA) – Nutzerkonten, Datenbank und Versand der Bestätigungs- und Passwort-E-Mails. Deine Daten liegen auf Servern in <b>Frankfurt am Main (EU)</b>. Mit Supabase besteht ein
            Vertrag zur Auftragsverarbeitung (Art. 28 DSGVO). Soweit ein Zugriff aus den USA möglich ist, stützt sich dieser auf die Standardvertragsklauseln der EU-Kommission. Datenschutzerklärung:{' '}
            <a href="https://supabase.com/privacy" target="_blank" rel="noreferrer">supabase.com/privacy</a>.
          </li>
        )}
        <li>
          <b>Open Food Facts</b> (Frankreich) – Wenn du online nach Lebensmitteln suchst oder einen Barcode abfragst, der nicht in der App enthalten ist, wird der Suchbegriff bzw. Barcode zusammen mit deiner
          IP-Adresse an Open Food Facts gesendet. Es werden dabei keine Kontodaten übertragen. Rechtsgrundlage: Vertragserfüllung (Art. 6 Abs. 1 S. 1 lit. b) DSGVO).
        </li>
      </ul>

      <h2>Speicherung im Browser – keine Cookies</h2>
      <p>
        IRONLOG setzt <b>keine Cookies</b>. Die App speichert technisch notwendige Daten im lokalen Speicher deines Browsers (localStorage) und in einem Offline-Cache (Service Worker), z. B. deine Anmeldung,
        das laufende Training, Favoriten, zuletzt genutzte Lebensmittel, Trainings, die noch hochgeladen werden müssen, und die App-Dateien für die Offline-Nutzung. Das ist unbedingt erforderlich, damit
        die App funktioniert, und erfolgt daher ohne Einwilligung (§ 25 Abs. 2 Nr. 2 TDDDG). Du kannst diese Daten jederzeit über die Einstellungen deines Browsers löschen.
      </p>

      <h2>Kamera</h2>
      <p>Für den Barcode-Scanner fragt dein Browser nach Zugriff auf die Kamera. Das Bild wird nur auf deinem Gerät ausgewertet und weder gespeichert noch übertragen.</p>

      <h2>Datenexport</h2>
      <p>Unter Einstellungen → „Meine Daten“ kannst du alle deine Daten als Datei (JSON/CSV) herunterladen (Recht auf Datenübertragbarkeit, Art. 20 DSGVO).</p>

      <h2>Maßgebliche Rechtsgrundlagen</h2>
      <p>
        <strong>Maßgebliche Rechtsgrundlagen nach der DSGVO: </strong>Im Folgenden erhalten Sie eine Übersicht der Rechtsgrundlagen der DSGVO, auf deren Basis wir personenbezogene Daten verarbeiten. Bitte nehmen
        Sie zur Kenntnis, dass neben den Regelungen der DSGVO nationale Datenschutzvorgaben in Ihrem bzw. unserem Wohn- oder Sitzland gelten können. Sollten ferner im Einzelfall speziellere Rechtsgrundlagen
        maßgeblich sein, teilen wir Ihnen diese in der Datenschutzerklärung mit.
      </p>
      <ul>
        <li>
          <strong>Einwilligung (Art. 6 Abs. 1 S. 1 lit. a) DSGVO)</strong> - Die betroffene Person hat ihre Einwilligung in die Verarbeitung der sie betreffenden personenbezogenen Daten für einen spezifischen
          Zweck oder mehrere bestimmte Zwecke gegeben.
        </li>
        <li>
          <strong>Vertragserfüllung und vorvertragliche Anfragen (Art. 6 Abs. 1 S. 1 lit. b) DSGVO)</strong> - Die Verarbeitung ist für die Erfüllung eines Vertrags, dessen Vertragspartei die betroffene Person
          ist, oder zur Durchführung vorvertraglicher Maßnahmen erforderlich, die auf Anfrage der betroffenen Person erfolgen.
        </li>
        <li>
          <strong>Rechtliche Verpflichtung (Art. 6 Abs. 1 S. 1 lit. c) DSGVO)</strong> - Die Verarbeitung ist zur Erfüllung einer rechtlichen Verpflichtung erforderlich, der der Verantwortliche unterliegt.
        </li>
        <li>
          <strong>Berechtigte Interessen (Art. 6 Abs. 1 S. 1 lit. f) DSGVO)</strong> - die Verarbeitung ist zur Wahrung der berechtigten Interessen des Verantwortlichen oder eines Dritten notwendig,
          vorausgesetzt, dass die Interessen, Grundrechte und Grundfreiheiten der betroffenen Person, die den Schutz personenbezogener Daten verlangen, nicht überwiegen.
        </li>
        <li>
          <strong>Ausdrückliche Einwilligung in die Verarbeitung von Gesundheitsdaten (Art. 9 Abs. 2 lit. a) DSGVO)</strong> - siehe Abschnitt „Gesundheitsdaten“.
        </li>
      </ul>
      <p>
        <strong>Nationale Datenschutzregelungen in Deutschland: </strong>Zusätzlich zu den Datenschutzregelungen der DSGVO gelten nationale Regelungen zum Datenschutz in Deutschland. Hierzu gehört insbesondere
        das Bundesdatenschutzgesetz (BDSG). Das BDSG enthält insbesondere Spezialregelungen zum Recht auf Auskunft, zum Recht auf Löschung, zum Widerspruchsrecht, zur Verarbeitung besonderer Kategorien
        personenbezogener Daten, zur Verarbeitung für andere Zwecke und zur Übermittlung sowie automatisierten Entscheidungsfindung im Einzelfall einschließlich Profiling. Ferner können
        Landesdatenschutzgesetze der einzelnen Bundesländer zur Anwendung gelangen.
      </p>
      <p>
        <strong>Geltung der Datenschutzvorgaben im Sitzland: </strong>In dem Land, in dem der Verantwortliche seinen Sitz hat, gelten neben der Datenschutz-Grundverordnung (DSGVO) auch nationale
        Datenschutzvorschriften.
      </p>

      <h2>Sicherheitsmaßnahmen</h2>
      <p>
        Wir treffen nach Maßgabe der gesetzlichen Vorgaben unter Berücksichtigung des Stands der Technik, der Implementierungskosten und der Art, des Umfangs, der Umstände und der Zwecke der Verarbeitung sowie
        der unterschiedlichen Eintrittswahrscheinlichkeiten und des Ausmaßes der Bedrohung der Rechte und Freiheiten natürlicher Personen geeignete technische und organisatorische Maßnahmen, um ein dem Risiko
        angemessenes Schutzniveau zu gewährleisten.
      </p>
      <p>
        Zu den Maßnahmen gehören insbesondere die Sicherung der Vertraulichkeit, Integrität und Verfügbarkeit von Daten durch Kontrolle des physischen und elektronischen Zugangs zu den Daten als auch des sie
        betreffenden Zugriffs, der Eingabe, der Weitergabe, der Sicherung der Verfügbarkeit und ihrer Trennung. Des Weiteren haben wir Verfahren eingerichtet, die eine Wahrnehmung von Betroffenenrechten, die
        Löschung von Daten und Reaktionen auf die Gefährdung der Daten gewährleisten. Ferner berücksichtigen wir den Schutz personenbezogener Daten bereits bei der Entwicklung bzw. Auswahl von Hardware, Software
        sowie Verfahren entsprechend dem Prinzip des Datenschutzes, durch Technikgestaltung und durch datenschutzfreundliche Voreinstellungen.
      </p>
      <p>
        Sicherung von Online-Verbindungen durch TLS-/SSL-Verschlüsselungstechnologie (HTTPS): Um die Daten der Nutzer, die über unsere Online-Dienste übertragen werden, vor unerlaubten Zugriffen zu schützen,
        setzen wir auf die TLS-/SSL-Verschlüsselungstechnologie. Secure Sockets Layer (SSL) und Transport Layer Security (TLS) sind die Eckpfeiler der sicheren Datenübertragung im Internet. Diese Technologien
        verschlüsseln die Informationen, die zwischen der Website oder App und dem Browser des Nutzers (oder zwischen zwei Servern) übertragen werden, wodurch die Daten vor unbefugtem Zugriff geschützt sind. TLS,
        als die weiterentwickelte und sicherere Version von SSL, gewährleistet, dass alle Datenübertragungen den höchsten Sicherheitsstandards entsprechen. Wenn eine Website durch ein SSL-/TLS-Zertifikat
        gesichert ist, wird dies durch die Anzeige von HTTPS in der URL signalisiert. Dies dient als ein Indikator für die Nutzer, dass ihre Daten sicher und verschlüsselt übertragen werden.
      </p>

      <h2>Übermittlung von personenbezogenen Daten</h2>
      <p>
        Im Rahmen unserer Verarbeitung von personenbezogenen Daten kommt es vor, dass diese an andere Stellen, Unternehmen, rechtlich selbstständige Organisationseinheiten oder Personen übermittelt beziehungsweise
        ihnen gegenüber offengelegt werden. Zu den Empfängern dieser Daten können z. B. mit IT-Aufgaben beauftragte Dienstleister gehören oder Anbieter von Diensten und Inhalten, die in eine Website eingebunden
        sind. In solchen Fällen beachten wir die gesetzlichen Vorgaben und schließen insbesondere entsprechende Verträge bzw. Vereinbarungen, die dem Schutz Ihrer Daten dienen, mit den Empfängern Ihrer Daten ab.
      </p>

      <h2>Internationale Datentransfers</h2>
      <p>
        Datenverarbeitung in Drittländern: Sofern wir Daten in ein Drittland, das heißt außerhalb der Europäischen Union (EU) oder des Europäischen Wirtschaftsraums (EWR), übermitteln oder dies im Rahmen der
        Nutzung von Diensten Dritter oder der Offenlegung bzw. Übermittlung von Daten an andere Personen, Stellen oder Unternehmen geschieht, erfolgt dies stets im Einklang mit den gesetzlichen Vorgaben. Erkennbar
        wird ein solcher Transfer anhand der Postadresse des jeweiligen Anbieters oder anhand eines ausdrücklichen Hinweises in dieser Datenschutzerklärung.
      </p>
      <p>Je nach Empfänger und Zielland stützen wir die Übermittlung auf eine der folgenden Grundlagen:</p>
      <p>
        a) einen Angemessenheitsbeschluss der EU-Kommission für das jeweilige Land, für Übermittlungen in die USA insbesondere das EU-US Data Privacy Framework (DPF), das durch Angemessenheitsbeschluss vom
        10.07.2023 anerkannt wurde und für das eine Zertifizierung des Empfängers erforderlich ist,
      </p>
      <p>b) geeignete Garantien im Sinne des Art. 46 DSGVO, insbesondere die Standardvertragsklauseln der EU-Kommission,</p>
      <p>c) eine Ausnahme nach Art. 49 DSGVO, insbesondere Ihre ausdrückliche Einwilligung oder die Erforderlichkeit der Übermittlung zur Erfüllung eines Vertrages mit Ihnen.</p>
      <p>
        Welche dieser Grundlagen im Einzelfall einschlägig ist, geben wir bei dem jeweiligen Dienst oder Anbieter an. Liegen für einen Empfänger mehrere Grundlagen vor, etwa eine DPF-Zertifizierung und
        zusätzlich Standardvertragsklauseln, gilt die weitere Grundlage als Rückfalloption, falls die vorrangige entfällt.
      </p>
      <p>
        Eine Liste der nach dem DPF zertifizierten Unternehmen finden Sie auf der Website des US-Handelsministeriums unter{' '}
        <a href="https://www.dataprivacyframework.gov/" target="_blank" rel="noreferrer">https://www.dataprivacyframework.gov/</a> (in englischer Sprache). Informationen zu Drittlandtransfers und geltenden
        Angemessenheitsbeschlüssen können Sie dem Informationsangebot der EU-Kommission entnehmen:{' '}
        <a href="https://commission.europa.eu/law/law-topic/data-protection/international-dimension-data-protection_en?prefLang=de" target="_blank" rel="noreferrer">
          https://commission.europa.eu/law/law-topic/data-protection/international-dimension-data-protection_en?prefLang=de
        </a>
        .
      </p>

      <h2>Allgemeine Informationen zur Datenspeicherung und Löschung</h2>
      <p>
        Wir löschen personenbezogene Daten, die wir verarbeiten, gemäß den gesetzlichen Bestimmungen, sobald die zugrundeliegenden Einwilligungen widerrufen werden oder keine weiteren rechtlichen Grundlagen für
        die Verarbeitung bestehen. Dies betrifft Fälle, in denen der ursprüngliche Verarbeitungszweck entfällt oder die Daten nicht mehr benötigt werden. Ausnahmen von dieser Regelung bestehen, wenn gesetzliche
        Pflichten oder besondere Interessen eine längere Aufbewahrung oder Archivierung der Daten erfordern.
      </p>
      <p>
        Insbesondere müssen Daten, die aus handels- oder steuerrechtlichen Gründen aufbewahrt werden müssen oder deren Speicherung notwendig ist zur Rechtsverfolgung oder zum Schutz der Rechte anderer natürlicher
        oder juristischer Personen, entsprechend archiviert werden.
      </p>
      <p>Unsere Datenschutzhinweise enthalten zusätzliche Informationen zur Aufbewahrung und Löschung von Daten, die speziell für bestimmte Verarbeitungsprozesse gelten.</p>
      <p>
        Bei mehreren Angaben zur Aufbewahrungsdauer oder Löschungsfristen eines Datums, ist stets die längste Frist maßgeblich. Daten, die nicht mehr für den ursprünglich vorgesehenen Zweck, sondern aufgrund
        gesetzlicher Vorgaben oder anderer Gründe aufbewahrt werden, verarbeiten wir ausschließlich zu den Gründen, die ihre Aufbewahrung rechtfertigen.
      </p>
      <p>
        Fristbeginn mit Ablauf des Jahres: Beginnt eine Frist nicht ausdrücklich zu einem bestimmten Datum und beträgt sie mindestens ein Jahr, so startet sie automatisch am Ende des Kalenderjahres, in dem das
        fristauslösende Ereignis eingetreten ist. Im Fall laufender Vertragsverhältnisse, in deren Rahmen Daten gespeichert werden, ist das fristauslösende Ereignis der Zeitpunkt des Wirksamwerdens der Kündigung
        oder sonstige Beendigung des Rechtsverhältnisses.
      </p>
      <p>
        <strong>Für IRONLOG gilt konkret:</strong> Deine App-Daten bleiben gespeichert, bis du sie oder dein Konto löschst. Beim Löschen des Kontos werden alle zugehörigen Daten sofort endgültig gelöscht.
      </p>

      <h2>Rechte der betroffenen Personen</h2>
      <p>Rechte der betroffenen Personen aus der DSGVO: Ihnen stehen als Betroffene nach der DSGVO verschiedene Rechte zu, die sich insbesondere aus Art. 15 bis 21 DSGVO ergeben:</p>
      <ul>
        <li>
          <strong>
            Widerspruchsrecht: Sie haben das Recht, aus Gründen, die sich aus Ihrer besonderen Situation ergeben, jederzeit gegen die Verarbeitung der Sie betreffenden personenbezogenen Daten, die aufgrund von
            Art. 6 Abs. 1 lit. e oder f DSGVO erfolgt, Widerspruch einzulegen; dies gilt auch für ein auf diese Bestimmungen gestütztes Profiling. Werden die Sie betreffenden personenbezogenen Daten verarbeitet, um
            Direktwerbung zu betreiben, haben Sie das Recht, jederzeit Widerspruch gegen die Verarbeitung der Sie betreffenden personenbezogenen Daten zum Zwecke derartiger Werbung einzulegen; dies gilt auch für
            das Profiling, soweit es mit solcher Direktwerbung in Verbindung steht.
          </strong>
        </li>
        <li><strong>Widerrufsrecht bei Einwilligungen:</strong> Sie haben das Recht, erteilte Einwilligungen jederzeit zu widerrufen.</li>
        <li>
          <strong>Auskunftsrecht:</strong> Sie haben das Recht, eine Bestätigung darüber zu verlangen, ob betreffende Daten verarbeitet werden und auf Auskunft über diese Daten sowie auf weitere Informationen und
          Kopie der Daten entsprechend den gesetzlichen Vorgaben.
        </li>
        <li>
          <strong>Recht auf Berichtigung:</strong> Sie haben entsprechend den gesetzlichen Vorgaben das Recht, die Vervollständigung der Sie betreffenden Daten oder die Berichtigung der Sie betreffenden
          unrichtigen Daten zu verlangen.
        </li>
        <li>
          <strong>Recht auf Löschung und Einschränkung der Verarbeitung:</strong> Sie haben nach Maßgabe der gesetzlichen Vorgaben das Recht, zu verlangen, dass Sie betreffende Daten unverzüglich gelöscht werden,
          bzw. alternativ nach Maßgabe der gesetzlichen Vorgaben eine Einschränkung der Verarbeitung der Daten zu verlangen.
        </li>
        <li>
          <strong>Recht auf Datenübertragbarkeit:</strong> Sie haben das Recht, Sie betreffende Daten, die Sie uns bereitgestellt haben, nach Maßgabe der gesetzlichen Vorgaben in einem strukturierten, gängigen
          und maschinenlesbaren Format zu erhalten oder deren Übermittlung an einen anderen Verantwortlichen zu fordern.
        </li>
        <li>
          <strong>Beschwerde bei Aufsichtsbehörde:</strong> Unbeschadet eines anderweitigen verwaltungsrechtlichen oder gerichtlichen Rechtsbehelfs haben Sie das Recht auf Beschwerde bei einer
          Datenschutzaufsichtsbehörde, wenn Sie der Ansicht sind, dass die Verarbeitung Ihrer personenbezogenen Daten gegen die DSGVO verstößt. Die Beschwerde kann insbesondere bei einer Aufsichtsbehörde in dem
          Mitgliedstaat Ihres gewöhnlichen Aufenthaltsorts, Ihres Arbeitsplatzes oder des Orts des mutmaßlichen Verstoßes eingelegt werden.
        </li>
      </ul>
      <p>
        Für uns zuständig ist: Der Landesbeauftragte für den Datenschutz und die Informationsfreiheit Baden-Württemberg, Lautenschlagerstraße 20, 70173 Stuttgart,{' '}
        <a href="https://www.baden-wuerttemberg.datenschutz.de" target="_blank" rel="noreferrer">baden-wuerttemberg.datenschutz.de</a>.
      </p>

      <h2>Bereitstellung des Onlineangebots und Webhosting</h2>
      <p>
        Wir verarbeiten die Daten der Nutzer, um ihnen unsere Online-Dienste zur Verfügung stellen zu können. Zu diesem Zweck verarbeiten wir die IP-Adresse des Nutzers, die notwendig ist, um die Inhalte und
        Funktionen unserer Online-Dienste an den Browser oder das Endgerät der Nutzer zu übermitteln.
      </p>
      <ul>
        <li>
          <strong>Verarbeitete Datenarten:</strong> Nutzungsdaten (z. B. Seitenaufrufe und Verweildauer, Klickpfade, Nutzungsintensität und -frequenz, verwendete Gerätetypen und Betriebssysteme, Interaktionen mit
          Inhalten und Funktionen); Meta-, Kommunikations- und Verfahrensdaten (z. B. IP-Adressen, Zeitangaben, Identifikationsnummern, beteiligte Personen). Protokolldaten (z. B. Logfiles betreffend Logins oder
          den Abruf von Daten oder Zugriffszeiten.).
        </li>
        <li><strong>Betroffene Personen:</strong> Nutzer (z. B. Webseitenbesucher, Nutzer von Onlinediensten).</li>
        <li>
          <strong>Zwecke der Verarbeitung und berechtigte Interessen:</strong> Bereitstellung unseres Onlineangebotes und Nutzerfreundlichkeit; Informationstechnische Infrastruktur (Betrieb und Bereitstellung von
          Informationssystemen und technischen Geräten (Computer, Server etc.)). Sicherheitsmaßnahmen.
        </li>
        <li><strong>Aufbewahrung und Löschung:</strong> Löschung entsprechend Angaben im Abschnitt „Allgemeine Informationen zur Datenspeicherung und Löschung“.</li>
        <li><strong>Rechtsgrundlagen:</strong> Berechtigte Interessen (Art. 6 Abs. 1 S. 1 lit. f) DSGVO).</li>
      </ul>
      <p><strong>Weitere Hinweise zu Verarbeitungsprozessen, Verfahren und Diensten:</strong></p>
      <ul>
        <li>
          <strong>Bereitstellung Onlineangebot auf gemietetem Speicherplatz: </strong>Für die Bereitstellung unseres Onlineangebotes nutzen wir Speicherplatz, Rechenkapazität und Software, die wir von einem
          entsprechenden Serveranbieter (auch „Webhoster“ genannt) mieten oder anderweitig beziehen (hier: Cloudflare, siehe Abschnitt „Dienstleister“); <strong>Rechtsgrundlagen:</strong> Berechtigte Interessen
          (Art. 6 Abs. 1 S. 1 lit. f) DSGVO).
        </li>
        <li>
          <strong>Erhebung von Zugriffsdaten und Logfiles: </strong>Der Zugriff auf unser Onlineangebot wird in Form von sogenannten „Server-Logfiles“ protokolliert. Zu den Serverlogfiles können die Adresse und
          der Name der abgerufenen Webseiten und Dateien, Datum und Uhrzeit des Abrufs, übertragene Datenmengen, Meldung über erfolgreichen Abruf, Browsertyp nebst Version, das Betriebssystem des Nutzers,
          Referrer URL (die zuvor besuchte Seite) und im Regelfall IP-Adressen und der anfragende Provider gehören. Die Serverlogfiles können zum einen zu Sicherheitszwecken eingesetzt werden, z. B. um eine
          Überlastung der Server zu vermeiden (insbesondere im Fall von missbräuchlichen Angriffen, sogenannten DDoS-Attacken), und zum anderen, um die Auslastung der Server und ihre Stabilität sicherzustellen;{' '}
          <strong>Rechtsgrundlagen:</strong> Berechtigte Interessen (Art. 6 Abs. 1 S. 1 lit. f) DSGVO). <strong>Löschung von Daten:</strong> Logfile-Informationen werden für die Dauer von maximal 30 Tagen
          gespeichert und danach gelöscht oder anonymisiert. Daten, deren weitere Aufbewahrung zu Beweiszwecken erforderlich ist, sind bis zur endgültigen Klärung des jeweiligen Vorfalls von der Löschung
          ausgenommen.
        </li>
      </ul>

      <h2>Kontakt- und Anfrageverwaltung</h2>
      <p>
        Bei der Kontaktaufnahme mit uns (z. B. per Post, E-Mail oder via soziale Medien) sowie im Rahmen bestehender Nutzer- und Geschäftsbeziehungen werden die Angaben der anfragenden Personen verarbeitet,
        soweit dies zur Beantwortung der Kontaktanfragen und etwaiger angefragter Maßnahmen erforderlich ist.
      </p>
      <ul>
        <li>
          <strong>Verarbeitete Datenarten:</strong> Kontaktdaten (z. B. Post- und E-Mail-Adressen oder Telefonnummern); Inhaltsdaten (z. B. textliche oder bildliche Nachrichten und Beiträge sowie die sie
          betreffenden Informationen, wie z. B. Angaben zur Autorenschaft oder Zeitpunkt der Erstellung). Meta-, Kommunikations- und Verfahrensdaten (z. B. IP-Adressen, Zeitangaben, Identifikationsnummern,
          beteiligte Personen).
        </li>
        <li><strong>Betroffene Personen:</strong> Kommunikationspartner.</li>
        <li>
          <strong>Zwecke der Verarbeitung und berechtigte Interessen:</strong> Kommunikation; Organisations- und Verwaltungsverfahren; Feedback. Bereitstellung unseres Onlineangebotes und Nutzerfreundlichkeit.
        </li>
        <li><strong>Aufbewahrung und Löschung:</strong> Löschung entsprechend Angaben im Abschnitt „Allgemeine Informationen zur Datenspeicherung und Löschung“.</li>
        <li>
          <strong>Rechtsgrundlagen:</strong> Berechtigte Interessen (Art. 6 Abs. 1 S. 1 lit. f) DSGVO). Vertragserfüllung und vorvertragliche Anfragen (Art. 6 Abs. 1 S. 1 lit. b) DSGVO).
        </li>
      </ul>

      <h2>Änderung und Aktualisierung</h2>
      <p>
        Wir bitten Sie, sich regelmäßig über den Inhalt unserer Datenschutzerklärung zu informieren. Wir passen die Datenschutzerklärung an, sobald die Änderungen der von uns durchgeführten Datenverarbeitungen
        dies erforderlich machen. Wir informieren Sie, sobald durch die Änderungen eine Mitwirkungshandlung Ihrerseits (z. B. Einwilligung) oder eine sonstige individuelle Benachrichtigung erforderlich wird.
      </p>
      <p>
        Sofern wir in dieser Datenschutzerklärung Adressen und Kontaktinformationen von Unternehmen und Organisationen angeben, bitten wir zu beachten, dass die Adressen sich über die Zeit ändern können und
        bitten die Angaben vor Kontaktaufnahme zu prüfen.
      </p>

      <h2>Begriffsdefinitionen</h2>
      <p>
        In diesem Abschnitt erhalten Sie eine Übersicht über die in dieser Datenschutzerklärung verwendeten Begrifflichkeiten. Soweit die Begrifflichkeiten gesetzlich definiert sind, gelten deren gesetzliche
        Definitionen. Die nachfolgenden Erläuterungen sollen dagegen vor allem dem Verständnis dienen.
      </p>
      <ul>
        <li>
          <strong>Bestandsdaten:</strong> Bestandsdaten umfassen wesentliche Informationen, die für die Identifikation und Verwaltung von Vertragspartnern, Benutzerkonten, Profilen und ähnlichen Zuordnungen
          notwendig sind. Diese Daten können u.a. persönliche und demografische Angaben wie Namen, Kontaktinformationen (Adressen, Telefonnummern, E-Mail-Adressen), Geburtsdaten und spezifische Identifikatoren
          (Benutzer-IDs) beinhalten. Bestandsdaten bilden die Grundlage für jegliche formelle Interaktion zwischen Personen und Diensten, Einrichtungen oder Systemen, indem sie eine eindeutige Zuordnung und
          Kommunikation ermöglichen.
        </li>
        <li>
          <strong>Inhaltsdaten:</strong> Inhaltsdaten umfassen Informationen, die im Zuge der Erstellung, Bearbeitung und Veröffentlichung von Inhalten aller Art generiert werden. Diese Kategorie von Daten kann
          Texte, Bilder, Videos, Audiodateien und andere multimediale Inhalte einschließen, die auf verschiedenen Plattformen und Medien veröffentlicht werden. Inhaltsdaten sind nicht nur auf den eigentlichen
          Inhalt beschränkt, sondern beinhalten auch Metadaten, die Informationen über den Inhalt selbst liefern, wie Tags, Beschreibungen, Autoreninformationen und Veröffentlichungsdaten.
        </li>
        <li>
          <strong>Kontaktdaten:</strong> Kontaktdaten sind essentielle Informationen, die die Kommunikation mit Personen oder Organisationen ermöglichen. Sie umfassen u.a. Telefonnummern, postalische Adressen und
          E-Mail-Adressen, sowie Kommunikationsmittel wie soziale Medien-Handles und Instant-Messaging-Identifikatoren.
        </li>
        <li>
          <strong>Meta-, Kommunikations- und Verfahrensdaten:</strong> Meta-, Kommunikations- und Verfahrensdaten sind Kategorien, die Informationen über die Art und Weise enthalten, wie Daten verarbeitet,
          übermittelt und verwaltet werden. Meta-Daten, auch bekannt als Daten über Daten, umfassen Informationen, die den Kontext, die Herkunft und die Struktur anderer Daten beschreiben. Sie können Angaben zur
          Dateigröße, dem Erstellungsdatum, dem Autor eines Dokuments und den Änderungshistorien beinhalten. Kommunikationsdaten erfassen den Austausch von Informationen zwischen Nutzern über verschiedene Kanäle,
          wie E-Mail-Verkehr, Anrufprotokolle, Nachrichten in sozialen Netzwerken und Chat-Verläufe, inklusive der beteiligten Personen, Zeitstempel und Übertragungswege. Verfahrensdaten beschreiben die Prozesse
          und Abläufe innerhalb von Systemen oder Organisationen, einschließlich Workflow-Dokumentationen, Protokolle von Transaktionen und Aktivitäten, sowie Audit-Logs, die zur Nachverfolgung und Überprüfung
          von Vorgängen verwendet werden.
        </li>
        <li>
          <strong>Nutzungsdaten:</strong> Nutzungsdaten beziehen sich auf Informationen, die erfassen, wie Nutzer mit digitalen Produkten, Dienstleistungen oder Plattformen interagieren. Diese Daten umfassen eine
          breite Palette von Informationen, die aufzeigen, wie Nutzer Anwendungen nutzen, welche Funktionen sie bevorzugen, wie lange sie auf bestimmten Seiten verweilen und über welche Pfade sie durch eine
          Anwendung navigieren. Nutzungsdaten können auch die Häufigkeit der Nutzung, Zeitstempel von Aktivitäten, IP-Adressen, Geräteinformationen und Standortdaten einschließen. Sie sind besonders wertvoll für
          die Analyse des Nutzerverhaltens, die Optimierung von Benutzererfahrungen, das Personalisieren von Inhalten und das Verbessern von Produkten oder Dienstleistungen. Darüber hinaus spielen Nutzungsdaten
          eine entscheidende Rolle beim Erkennen von Trends, Vorlieben und möglichen Problembereichen innerhalb digitaler Angebote.
        </li>
        <li>
          <strong>Personenbezogene Daten:</strong> „Personenbezogene Daten“ sind alle Informationen, die sich auf eine identifizierte oder identifizierbare natürliche Person (im Folgenden „betroffene Person“)
          beziehen; als identifizierbar wird eine natürliche Person angesehen, die direkt oder indirekt, insbesondere mittels Zuordnung zu einer Kennung wie einem Namen, zu einer Kennnummer, zu Standortdaten, zu
          einer Online-Kennung (z. B. Cookie) oder zu einem oder mehreren besonderen Merkmalen identifiziert werden kann, die Ausdruck der physischen, physiologischen, genetischen, psychischen, wirtschaftlichen,
          kulturellen oder sozialen Identität dieser natürlichen Person sind.
        </li>
        <li>
          <strong>Protokolldaten:</strong> Protokolldaten sind Informationen über Ereignisse oder Aktivitäten, die in einem System oder Netzwerk protokolliert wurden. Diese Daten enthalten typischerweise
          Informationen wie Zeitstempel, IP-Adressen, Benutzeraktionen, Fehlermeldungen und andere Details über die Nutzung oder den Betrieb eines Systems. Protokolldaten werden oft zur Analyse von
          Systemproblemen, zur Sicherheitsüberwachung oder zur Erstellung von Leistungsberichten verwendet.
        </li>
        <li>
          <strong>Verantwortlicher:</strong> Als „Verantwortlicher“ wird die natürliche oder juristische Person, Behörde, Einrichtung oder andere Stelle, die allein oder gemeinsam mit anderen über die Zwecke und
          Mittel der Verarbeitung von personenbezogenen Daten entscheidet, bezeichnet.
        </li>
        <li>
          <strong>Verarbeitung:</strong> „Verarbeitung“ ist jeder mit oder ohne Hilfe automatisierter Verfahren ausgeführte Vorgang oder jede solche Vorgangsreihe im Zusammenhang mit personenbezogenen Daten. Der
          Begriff reicht weit und umfasst praktisch jeden Umgang mit Daten, sei es das Erheben, das Auswerten, das Speichern, das Übermitteln oder das Löschen.
        </li>
      </ul>
      <p className="text-xs text-white/40">
        <a href="https://datenschutz-generator.de/" title="Rechtstext von Dr. Schwenke - für weitere Informationen bitte anklicken." target="_blank" rel="noopener noreferrer nofollow">
          Erstellt mit kostenlosem Datenschutz-Generator.de von Dr. Thomas Schwenke
        </a>
      </p>
    </Shell>
  )
}
