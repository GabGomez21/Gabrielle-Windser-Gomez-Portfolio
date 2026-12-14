import { Ionicons } from "@expo/vector-icons";
import { Image } from "expo-image";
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
      <View className="flex-1 bg-light-surface items-center justify-center p-6">
        <ActivityIndicator size="large" color="#7800CE" />
        <Text className="text-light-on-surface-variant text-sm mt-3">
          Loading credentials...
        </Text>
      </View>
    );
  }

  if (error || !data) {
    return (
      <View className="flex-1 bg-light-surface items-center justify-center p-6">
        <Text className="text-light-on-surface text-lg font-bold">
          Unable to load credentials
        </Text>
        <Text className="text-light-on-surface-variant text-sm mt-2 text-center">
          {error ?? "No portfolio records were returned by the active handler."}
        </Text>
      </View>
    );
  }

  const { profile, skills, education, experience, certifications } = data;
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

      <ScrollView className="flex-1 bg-light-surface">
        <Container className="py-10 sm:py-14">
          <SectionHeader
            eyebrow="PROFILE & BACKGROUND"
            title="About & Credentials"
            subtitle="A complete record of my academic track, Philippine Army Reserve service, campus operations roles, hospitality background, and national certifications."
          />

          {/* Personal Overview Card */}
          <View className="bg-light-surface-container-lowest border border-light-surface-container rounded-3xl p-6 sm:p-8 shadow-sm mb-12">
            <View className="flex-col md:flex-row md:items-center md:justify-between gap-6 pb-6 border-b border-light-surface-container">
              <View className="flex-row items-center gap-4 flex-1">
                <View className="w-20 h-20 rounded-2xl overflow-hidden border-2 border-light-primary/25 bg-light-surface shrink-0">
                  <Image
                    source={profile.avatarSource}
                    contentFit="cover"
                    contentPosition="top"
                    accessibilityLabel={`Formal portrait of ${profile.fullName}`}
                    style={{ width: "100%", height: "100%" }}
                  />
                </View>
                <View className="flex-1">
                  <Text className="text-xs font-semibold uppercase tracking-widest text-light-primary mb-1">
                    Full Legal Name
                  </Text>
                  <Text className="text-xl sm:text-3xl font-extrabold text-light-on-surface">
                    {profile.fullName}
                  </Text>
                  <Text className="text-sm sm:text-base font-medium text-light-on-surface-variant mt-1">
                    {profile.headline}
                  </Text>
                </View>
              </View>

              <View className="flex-row flex-wrap gap-2">
                {profile.nicknames.map((nickname) => (
                  <View
                    key={nickname}
                    className="px-3.5 py-1 rounded-full bg-light-surface-container-low border border-light-outline-variant"
                  >
                    <Text className="text-xs font-semibold text-light-primary">
                      &ldquo;{nickname}&rdquo;
                    </Text>
                  </View>
                ))}
              </View>
            </View>

            <View className="flex-col lg:flex-row gap-6 pt-6 items-start">
              <View className="flex-1 w-full">
                <View className="flex-col sm:flex-row flex-wrap gap-4">
                  <View className="flex-1 min-w-[180px] bg-light-surface-container-low border border-light-surface-container rounded-2xl p-4">
                    <View className="flex-row items-center gap-2 mb-1">
                      <Ionicons
                        name="calendar-outline"
                        size={15}
                        color="#7800CE"
                      />
                      <Text className="text-xs font-semibold uppercase tracking-wider text-light-on-surface-variant">
                        Date of Birth &amp; Age
                      </Text>
                    </View>
                    <Text className="text-sm font-semibold text-light-on-surface">
                      {profile.dateOfBirth} (Age {profile.age})
                    </Text>
                  </View>

                  <View className="flex-1 min-w-[180px] bg-light-surface-container-low border border-light-surface-container rounded-2xl p-4">
                    <View className="flex-row items-center gap-2 mb-1">
                      <Ionicons
                        name="location-outline"
                        size={15}
                        color="#7800CE"
                      />
                      <Text className="text-xs font-semibold uppercase tracking-wider text-light-on-surface-variant">
                        Location
                      </Text>
                    </View>
                    <Text className="text-sm font-semibold text-light-on-surface">
                      {profile.location}
                    </Text>
                  </View>

                  <View className="flex-1 min-w-[180px] bg-light-surface-container-low border border-light-surface-container rounded-2xl p-4">
                    <View className="flex-row items-center gap-2 mb-1">
                      <Ionicons
                        name="shield-checkmark-outline"
                        size={15}
                        color="#784700"
                      />
                      <Text className="text-xs font-semibold uppercase tracking-wider text-light-on-surface-variant">
                        Reserve Unit
                      </Text>
                    </View>
                    <Text className="text-sm font-semibold text-light-on-surface">
                      1301st Infantry Battalion (CAMANAVA)
                    </Text>
                  </View>
                </View>

                <Text className="text-sm sm:text-base text-light-on-surface-variant mt-5 leading-7">
                  {profile.shortIntro}
                </Text>
              </View>

              <View className="w-full lg:w-64 shrink-0 bg-light-surface-container-low rounded-2xl p-2 border border-light-surface-container">
                <View className="w-full h-64 rounded-xl overflow-hidden bg-light-surface">
                  <Image
                    source={profile.secondaryPhotoSource}
                    contentFit="cover"
                    contentPosition="top"
                    transition={200}
                    accessibilityLabel={`Candid photo of ${profile.displayName}`}
                    style={{ width: "100%", height: "100%" }}
                  />
                </View>
                <Text className="text-xs font-medium text-light-on-surface-variant text-center mt-2 pb-1">
                  Off-duty • {profile.greetingName}
                </Text>
              </View>
            </View>
          </View>

          {/* Skills Overview */}
          <View className="mb-14">
            <SectionHeader
              eyebrow="CORE CAPABILITIES"
              title="Multidisciplinary Skill Set"
              subtitle="Combining software development with hospitality operations and field leadership."
            />
            <View className="flex-col md:flex-row gap-5">
              {skills.map((category) => (
                <View
                  key={category.id}
                  className="flex-1 bg-light-surface-container-low border border-light-surface-container rounded-2xl p-5"
                >
                  <Text className="text-base font-bold text-light-on-surface">
                    {category.title}
                  </Text>
                  <Text className="text-xs text-light-on-surface-variant mt-1 mb-4 leading-5">
                    {category.subtitle}
                  </Text>
                  <View className="flex-row flex-wrap gap-2">
                    {category.skills.map((skill) => (
                      <View
                        key={skill}
                        className="px-3 py-1.5 rounded-full bg-light-surface-container-lowest border border-light-outline-variant"
                      >
                        <Text className="text-xs font-semibold text-light-on-surface">
                          {skill}
                        </Text>
                      </View>
                    ))}
                  </View>
                </View>
              ))}
            </View>
          </View>

          {/* Education Section */}
          <View className="mb-14">
            <SectionHeader
              eyebrow="ACADEMIC TIMELINE"
              title="Education"
              subtitle="Continuous progression from primary schooling in Caloocan City to Bachelor of Science in Computer Science."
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
                accent="primary"
                isLast={index === education.length - 1}
              />
            ))}
          </View>

          {/* Military Reserve Service Section */}
          <View className="mb-14">
            <SectionHeader
              eyebrow="NATIONAL SERVICE & FIELD LEADERSHIP"
              title="Military Reserve Service"
              subtitle="Tactical medical readiness and platoon leadership under the Philippine Army Reserve Force Command."
              accent="tertiary"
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
                accent="tertiary"
                isLast={index === militaryExperience.length - 1}
              />
            ))}
          </View>

          {/* Campus & Operations Roles Section */}
          <View className="mb-14">
            <SectionHeader
              eyebrow="UNIVERSITY SERVICE & ORGANIZATIONS"
              title="Campus & Operations Roles"
              subtitle="Hands-on institutional support and student association logistics."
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
                accent="primary"
                isLast={index === campusExperience.length - 1}
              />
            ))}
          </View>

          {/* Hospitality Work Experience Section */}
          <View className="mb-14">
            <SectionHeader
              eyebrow="INDUSTRY EXPERIENCE"
              title="Hospitality Work Experience"
              subtitle="Front-of-house and kitchen discipline earned through high-tempo restaurant operations."
              accent="tertiary"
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
                accent="tertiary"
                isLast={index === hospitalityExperience.length - 1}
              />
            ))}
          </View>

          {/* Certifications & Seminars Section */}
          <View className="mb-6">
            <SectionHeader
              eyebrow="VERIFIED CREDENTIALS"
              title="Certifications & Seminars"
              subtitle="Technical analytics training, TESDA national trade certifications, and youth leadership advocacy."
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
                accent={cert.category === "tech" ? "primary" : "tertiary"}
                isLast={index === certifications.length - 1}
              />
            ))}
          </View>
        </Container>
      </ScrollView>
    </>
  );
}
