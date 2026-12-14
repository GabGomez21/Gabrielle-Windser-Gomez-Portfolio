import { Ionicons } from "@expo/vector-icons";
import Head from "expo-router/head";
import { ActivityIndicator, ScrollView, Text, View } from "react-native";
import { Container } from "../components/Container";
import { SectionHeader } from "../components/SectionHeader";
import { TimelineCard } from "../components/TimelineCard";
import { usePortfolio } from "../hooks/usePortfolio";

export default function AboutScreen() {
  const { data, loading, error } = usePortfolio();

  if (loading && !data) {
    return (
      <View className="flex-1 bg-slate-950 items-center justify-center p-6">
        <ActivityIndicator size="large" color="#34d399" />
        <Text className="text-slate-400 text-sm mt-3">
          Loading credentials...
        </Text>
      </View>
    );
  }

  if (error || !data) {
    return (
      <View className="flex-1 bg-slate-950 items-center justify-center p-6">
        <Text className="text-slate-100 text-lg font-bold">
          Unable to load credentials
        </Text>
        <Text className="text-slate-400 text-sm mt-2 text-center">
          {error ?? "No portfolio records were returned by the active handler."}
        </Text>
      </View>
    );
  }

  const { profile, education, experience, certifications } = data;
  const militaryExperience = experience.filter(
    (item) => item.category === "military"
  );
  const campusExperience = experience.filter(
    (item) => item.category === "campus"
  );
  const hospitalityExperience = experience.filter(
    (item) => item.category === "hospitality"
  );

  const pageTitle = `About & Credentials — ${profile.displayName}`;

  return (
    <>
      <Head>
        <title>{pageTitle}</title>
        <meta
          name="description"
          content={`Academic background, Philippine Army Reserve service, campus operations, hospitality work experience, and TESDA/analytics certifications of ${profile.fullName}.`}
        />
        <meta property="og:title" content={pageTitle} />
        <meta property="og:type" content="profile" />
      </Head>

      <ScrollView className="flex-1 bg-slate-950">
        <Container className="py-8 sm:py-12">
          {/* Personal Overview Card */}
          <SectionHeader
            eyebrow="Profile & Background"
            title="About & Credentials"
            subtitle="A complete record of my academic track, military reserve service, campus operations roles, hospitality background, and national certifications."
            accent="emerald"
          />

          <View className="bg-slate-900 border border-slate-800 rounded-2xl p-6 mb-12">
            <View className="flex-col md:flex-row md:items-start md:justify-between gap-4 pb-5 border-b border-slate-800">
              <View className="flex-1">
                <Text className="text-xs font-semibold uppercase tracking-widest text-emerald-400 mb-1">
                  Full Legal Name
                </Text>
                <Text className="text-2xl sm:text-3xl font-extrabold text-slate-100">
                  {profile.fullName}
                </Text>
                <Text className="text-sm sm:text-base font-medium text-slate-300 mt-1.5">
                  {profile.headline}
                </Text>
              </View>

              <View className="flex-row flex-wrap gap-2">
                {profile.nicknames.map((nickname) => (
                  <View
                    key={nickname}
                    className="px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30"
                  >
                    <Text className="text-xs font-semibold text-emerald-300">
                      &ldquo;{nickname}&rdquo;
                    </Text>
                  </View>
                ))}
              </View>
            </View>

            <View className="flex-col sm:flex-row flex-wrap gap-4 pt-5">
              <View className="flex-1 min-w-[200px] bg-slate-950 border border-slate-800 rounded-xl p-4">
                <View className="flex-row items-center gap-2 mb-1">
                  <Ionicons name="calendar-outline" size={15} color="#34d399" />
                  <Text className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                    Date of Birth &amp; Age
                  </Text>
                </View>
                <Text className="text-sm font-semibold text-slate-100">
                  {profile.dateOfBirth} (Age {profile.age})
                </Text>
              </View>

              <View className="flex-1 min-w-[200px] bg-slate-950 border border-slate-800 rounded-xl p-4">
                <View className="flex-row items-center gap-2 mb-1">
                  <Ionicons name="location-outline" size={15} color="#34d399" />
                  <Text className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                    Location
                  </Text>
                </View>
                <Text className="text-sm font-semibold text-slate-100">
                  {profile.location}
                </Text>
              </View>

              <View className="flex-1 min-w-[200px] bg-slate-950 border border-slate-800 rounded-xl p-4">
                <View className="flex-row items-center gap-2 mb-1">
                  <Ionicons
                    name="shield-checkmark-outline"
                    size={15}
                    color="#fbbf24"
                  />
                  <Text className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                    Reserve Unit
                  </Text>
                </View>
                <Text className="text-sm font-semibold text-slate-100">
                  1301st Infantry Battalion (CAMANAVA)
                </Text>
              </View>
            </View>

            <Text className="text-sm sm:text-base text-slate-400 mt-5 leading-6">
              {profile.shortIntro}
            </Text>
          </View>

          {/* Education Section */}
          <View className="mb-12">
            <SectionHeader
              eyebrow="Academic Timeline"
              title="Education"
              subtitle="Continuous progression from primary schooling in Caloocan City to Bachelor of Science in Computer Science."
              accent="emerald"
            />
            {education.map((edu, index) => (
              <TimelineCard
                key={edu.id}
                title={edu.degree}
                organization={edu.institution}
                period={edu.period}
                badge={edu.status}
                description={edu.description}
                highlights={edu.highlights}
                accent="emerald"
                isLast={index === education.length - 1}
              />
            ))}
          </View>

          {/* Military Reserve Service Section */}
          <View className="mb-12">
            <SectionHeader
              eyebrow="National Service & Field Leadership"
              title="Military Reserve Service"
              subtitle="Tactical medical readiness and platoon leadership under the Philippine Army Reserve Force Command."
              accent="amber"
            />
            {militaryExperience.map((item, index) => (
              <TimelineCard
                key={item.id}
                title={item.role}
                organization={item.organization}
                subline={item.unitOrOffice}
                period={item.period}
                badge={item.badge}
                description={item.summary}
                highlights={item.highlights}
                accent="amber"
                isLast={index === militaryExperience.length - 1}
              />
            ))}
          </View>

          {/* Campus & Operations Roles Section */}
          <View className="mb-12">
            <SectionHeader
              eyebrow="University Service & Organizations"
              title="Campus & Operations Roles"
              subtitle="Hands-on institutional support and student association logistics."
              accent="emerald"
            />
            {campusExperience.map((item, index) => (
              <TimelineCard
                key={item.id}
                title={item.role}
                organization={item.organization}
                subline={item.unitOrOffice}
                period={item.period}
                badge={item.badge}
                description={item.summary}
                highlights={item.highlights}
                accent="emerald"
                isLast={index === campusExperience.length - 1}
              />
            ))}
          </View>

          {/* Hospitality Work Experience Section */}
          <View className="mb-12">
            <SectionHeader
              eyebrow="Industry Experience"
              title="Hospitality Work Experience"
              subtitle="Front-of-house and kitchen discipline earned through high-tempo restaurant operations."
              accent="amber"
            />
            {hospitalityExperience.map((item, index) => (
              <TimelineCard
                key={item.id}
                title={item.role}
                organization={item.organization}
                subline={item.unitOrOffice}
                period={item.period}
                badge={item.badge}
                description={item.summary}
                highlights={item.highlights}
                accent="amber"
                isLast={index === hospitalityExperience.length - 1}
              />
            ))}
          </View>

          {/* Certifications & Seminars Section */}
          <View className="mb-6">
            <SectionHeader
              eyebrow="Verified Credentials"
              title="Certifications & Seminars"
              subtitle="Technical analytics training, TESDA national trade certifications, and youth leadership advocacy."
              accent="emerald"
            />
            {certifications.map((cert, index) => (
              <TimelineCard
                key={cert.id}
                title={cert.title}
                organization={cert.issuer}
                period={cert.dateOrStatus}
                badge={
                  cert.category === "tech"
                    ? "Tech & Data"
                    : cert.category === "tesda"
                      ? "TESDA NC II"
                      : "Leadership & Advocacy"
                }
                description={cert.description}
                accent={cert.category === "tech" ? "emerald" : "amber"}
                isLast={index === certifications.length - 1}
              />
            ))}
          </View>
        </Container>
      </ScrollView>
    </>
  );
}
