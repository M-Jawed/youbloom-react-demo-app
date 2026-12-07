import Image from "next/image";
import Link from "next/link";
import {
  AlertCircle,
  ArrowLeft,
  Briefcase,
  Building2,
  Compass,
  ExternalLink,
  Globe,
  Mail,
  MapPin,
  Phone,
  Sparkles,
  UserX,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { getUsers } from "@/lib/actions/actions";
import { formatPhoneNumber } from "@/lib/utils";
import type { User } from "@/types";

const UserDetails = async ({
  params,
}: {
  params: Promise<{ username: string }>;
}) => {
  const { username } = await params;
  const decodedUsername = decodeURIComponent(username);
  const res = await getUsers();

  if (!res.success) {
    return (
      <section className="mx-auto w-full max-w-3xl px-6 pb-8 pt-4">
        <Card>
          <CardHeader className="justify-items-center text-center">
            <AlertCircle className="mb-2 size-8 text-destructive" />
            <CardTitle className="text-lg">Unable to load profile</CardTitle>
            <CardDescription>{res.message}</CardDescription>
          </CardHeader>
          <CardContent className="flex justify-center">
            <Button asChild variant="outline">
              <Link href="/">
                <ArrowLeft className="size-4" />
                Back to Users
              </Link>
            </Button>
          </CardContent>
        </Card>
      </section>
    );
  }

  const users: User[] = res.users ?? [];
  const user = users.find(
    (item) => item.username.toLowerCase() === decodedUsername.toLowerCase(),
  );

  if (!user) {
    return (
      <section className="mx-auto w-full max-w-3xl px-6 pb-8 pt-4">
        <Card>
          <CardHeader className="justify-items-center text-center">
            <UserX className="mb-2 size-8 text-muted-foreground" />
            <CardTitle className="text-lg">User not found</CardTitle>
            <CardDescription>
              No profile matched &ldquo;@{decodedUsername}&rdquo;.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex justify-center">
            <Button asChild>
              <Link href="/">
                <ArrowLeft className="size-4" />
                Back to Users
              </Link>
            </Button>
          </CardContent>
        </Card>
      </section>
    );
  }

  const formattedPhone = formatPhoneNumber(user.phone);
  const websiteHref = user.website.startsWith("http")
    ? user.website
    : `https://${user.website}`;
  const mapsHref = `https://www.google.com/maps?q=${encodeURIComponent(
    `${user.address.geo.lat},${user.address.geo.lng}`,
  )}`;

  return (
    <section className="mx-auto w-full max-w-5xl space-y-6 px-4 pb-8 pt-2 sm:px-6">
      <div className="flex items-center justify-between gap-4">
        <Button asChild variant="ghost" size="sm">
          <Link href="/">
            <ArrowLeft className="size-4" />
            Back to Users
          </Link>
        </Button>
      </div>

      <Card className="overflow-hidden pt-0">
        <div
          aria-hidden="true"
          className="h-28 w-full bg-linear-to-r from-primary/25 via-primary/10 to-secondary sm:h-36"
        />
        <CardContent className="relative -mt-12 space-y-5 sm:-mt-14">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end">
              <div className="relative size-24 shrink-0 overflow-hidden rounded-2xl border-4 border-card bg-muted shadow-md sm:size-28">
                <Image
                  src="/images/avatar_photo.avif"
                  alt={`${user.name} profile photo`}
                  fill
                  sizes="112px"
                  className="object-cover object-[50%_14%]"
                />
              </div>

              <div className="space-y-1 pb-1">
                <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
                  {user.name}
                </h1>
                <div className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
                  <span>@{user.username}</span>
                  <span aria-hidden="true">•</span>
                  <Badge variant={"secondary"}>
                    <Building2 className="size-3" /> {user.company.name}
                  </Badge>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <Button asChild size="lg">
                <Link href={`mailto:${user.email}`}>
                  <Mail className="size-4" />
                  Email
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link
                  href={websiteHref}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Globe className="size-4" />
                  Website
                  <ExternalLink className="size-3.5" />
                </Link>
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Contact Information</CardTitle>
            <CardDescription>
              Direct ways to reach {user.name.split(" ")[0]}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-start gap-3">
              <Mail className="mt-0.5 size-4 shrink-0 text-muted-foreground" />
              <div className="min-w-0 flex-1">
                <p className="text-xs font-medium text-muted-foreground">
                  Email
                </p>
                <Link
                  href={`mailto:${user.email}`}
                  className="block truncate text-sm font-medium hover:text-primary hover:underline"
                >
                  {user.email}
                </Link>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Phone className="mt-0.5 size-4 shrink-0 text-muted-foreground" />
              <div className="min-w-0 flex-1">
                <p className="text-xs font-medium text-muted-foreground">
                  Phone
                </p>
                <Link
                  href={`tel:${formattedPhone.replace(/\D/g, "")}`}
                  className="block text-sm font-medium hover:text-primary hover:underline"
                >
                  {formattedPhone}
                </Link>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Globe className="mt-0.5 size-4 shrink-0 text-muted-foreground" />
              <div className="min-w-0 flex-1">
                <p className="text-xs font-medium text-muted-foreground">
                  Website
                </p>
                <Link
                  href={websiteHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-sm font-medium hover:text-primary hover:underline"
                >
                  <span>{user.website}</span>
                  <ExternalLink className="size-3.5 shrink-0" />
                </Link>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Address &amp; Location</CardTitle>
            <CardDescription>Primary residence and coordinates</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-start gap-3">
              <MapPin className="mt-0.5 size-4 shrink-0 text-muted-foreground" />
              <div className="min-w-0 flex-1">
                <p className="text-xs font-medium text-muted-foreground">
                  Street Address
                </p>
                <p className="text-sm font-medium">
                  {user.address.street}, {user.address.suite}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Building2 className="mt-0.5 size-4 shrink-0 text-muted-foreground" />
              <div className="min-w-0 flex-1">
                <p className="text-xs font-medium text-muted-foreground">
                  City &amp; Postal Code
                </p>
                <p className="text-sm font-medium">
                  {user.address.city}, {user.address.zipcode}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Compass className="mt-0.5 size-4 shrink-0 text-muted-foreground" />
              <div className="min-w-0 flex-1">
                <p className="text-xs font-medium text-muted-foreground">
                  Geo Coordinates
                </p>
                <Link
                  href={mapsHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-sm font-medium hover:text-primary hover:underline"
                >
                  <span>
                    {user.address.geo.lat}, {user.address.geo.lng}
                  </span>
                  <ExternalLink className="size-3.5 shrink-0" />
                </Link>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Company</CardTitle>
          <CardDescription>Organization &amp; business focus</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="space-y-1.5 rounded-lg border bg-muted/40 p-4">
              <div className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
                <Building2 className="size-3.5" />
                <span>Organization</span>
              </div>
              <p className="text-sm font-semibold">{user.company.name}</p>
            </div>

            <div className="space-y-1.5 rounded-lg border bg-muted/40 p-4">
              <div className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
                <Sparkles className="size-3.5" />
                <span>Catchphrase</span>
              </div>
              <p className="text-sm font-medium">
                &ldquo;{user.company.catchPhrase}&rdquo;
              </p>
            </div>

            <div className="space-y-1.5 rounded-lg border bg-muted/40 p-4">
              <div className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
                <Briefcase className="size-3.5" />
                <span>Business Focus</span>
              </div>
              <p className="text-sm font-medium capitalize">
                {user.company.bs}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </section>
  );
};

export default UserDetails;
