import { Document, Page, Text, View, StyleSheet } from "@react-pdf/renderer";

const styles = StyleSheet.create({
  page: { padding: 30 },
  section: { marginBottom: 10 },
  label: { fontSize: 12, fontWeight: 700 },
  value: { fontSize: 12 },
});

export const TicketPdf = ({ flight, email }: { flight: any; email: string }) => (
  <Document>
    <Page size="A4" style={styles.page}>
      <View style={styles.section}><Text style={styles.label}>Email:</Text><Text style={styles.value}>{email}</Text></View>
      <View style={styles.section}><Text style={styles.label}>Flight:</Text><Text style={styles.value}>{flight.flight_number}</Text></View>
      <View style={styles.section}><Text style={styles.label}>From:</Text><Text style={styles.value}>{flight.departure_city}</Text></View>
      <View style={styles.section}><Text style={styles.label}>To:</Text><Text style={styles.value}>{flight.arrival_city}</Text></View>
      <View style={styles.section}><Text style={styles.label}>Departure:</Text><Text style={styles.value}>{new Date(flight.departure_time).toLocaleString()}</Text></View>
    </Page>
  </Document>
);
