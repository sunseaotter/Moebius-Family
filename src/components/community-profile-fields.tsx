"use client";

import { useState } from "react";
import {
  GD_SLOTS,
  WORK_PORTFOLIO_SLOTS,
  PERSONAL_WEBSITE_SLOTS,
  MIN_GD_ENTRIES,
  MIN_WORK_PORTFOLIO_ENTRIES,
  normalizeGd,
  normalizeWorkPortfolio,
  normalizePersonalWebsite,
} from "@/lib/slots";
import { NATIONALITIES, NATIONALITY_OPTIONS } from "@/lib/validation";
import { TTT_GROUPS, yearForTttGroup } from "@/lib/ttt-groups";
import { PhotoUploadField } from "@/components/photo-upload-field";
import { photoUrl } from "@/lib/photo";

export type ProfileFieldDefaults = {
  name?: string;
  alsoKnownAs?: string | null;
  nationality?: string;
  tttStartYear?: number;
  tttGroupName?: string;
  lifePurpose?: string;
  gd?: string[];
  workPortfolio?: string[];
  contactEmail?: string;
  contactEmailPublic?: boolean;
  fbId?: string | null;
  personalWebsite?: string[];
  profilePublic?: boolean;
  aboutYourself?: string | null;
};

export type ProfilePhoto = {
  userId: string;
  hasPhoto: boolean;
  updatedAt: Date;
};

const inputClass =
  "w-full rounded-lg border border-wood-200 bg-white px-3 py-2 text-wood-900 focus:border-sage-500 focus:outline-none";
const labelClass = "block text-sm text-wood-700 mb-1";

export function CommunityProfileFields({
  defaults,
  photo,
}: {
  defaults?: ProfileFieldDefaults;
  photo?: ProfilePhoto;
}) {
  const gd = normalizeGd(defaults?.gd);
  const workPortfolio = normalizeWorkPortfolio(defaults?.workPortfolio);
  const personalWebsite = normalizePersonalWebsite(defaults?.personalWebsite);

  const isKnownNationality = (NATIONALITIES as readonly string[]).includes(
    defaults?.nationality ?? ""
  );
  const [nationality, setNationality] = useState(
    !defaults?.nationality ? "" : isKnownNationality ? defaults.nationality : "Others"
  );

  const isKnownTttGroup = TTT_GROUPS.some((g) => g.name === defaults?.tttGroupName);
  const [tttGroupName, setTttGroupName] = useState(
    isKnownTttGroup ? defaults!.tttGroupName! : ""
  );
  const [tttStartYear, setTttStartYear] = useState<number | "">(defaults?.tttStartYear ?? "");

  function handleTttGroupChange(name: string) {
    setTttGroupName(name);
    const year = yearForTttGroup(name);
    if (year !== undefined) setTttStartYear(year);
  }

  return (
    <div className="space-y-6">
      <PhotoUploadField
        // Remount after each save: closes the crop preview and shows the stored photo.
        key={photo?.updatedAt.getTime()}
        existingPhotoUrl={photo?.hasPhoto ? photoUrl(photo.userId, photo.updatedAt) : undefined}
      />

      <div>
        <label className={labelClass} htmlFor="name">
          Name
        </label>
        <input
          id="name"
          name="name"
          required
          defaultValue={defaults?.name}
          className={inputClass}
        />
      </div>

      <div>
        <label className={labelClass} htmlFor="alsoKnownAs">
          Also Known As
        </label>
        <input
          id="alsoKnownAs"
          name="alsoKnownAs"
          defaultValue={defaults?.alsoKnownAs ?? ""}
          className={inputClass}
        />
      </div>

      <div>
        <label className={labelClass} htmlFor="nationality">
          Location
        </label>
        <select
          id="nationality"
          name="nationality"
          required
          value={nationality}
          onChange={(e) => setNationality(e.target.value)}
          className={inputClass}
        >
          <option value="" disabled>
            Select location…
          </option>
          {NATIONALITY_OPTIONS.map((n) => (
            <option key={n} value={n}>
              {n}
            </option>
          ))}
        </select>
        {nationality === "Others" && (
          <input
            name="nationalityOther"
            placeholder="Please specify your location"
            defaultValue={isKnownNationality ? "" : defaults?.nationality ?? ""}
            className={`${inputClass} mt-2`}
          />
        )}
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className={labelClass} htmlFor="tttGroupName">
            Your TTT Group Name
          </label>
          <select
            id="tttGroupName"
            name="tttGroupName"
            required
            value={tttGroupName}
            onChange={(e) => handleTttGroupChange(e.target.value)}
            className={inputClass}
          >
            <option value="" disabled>
              Select your TTT group…
            </option>
            {TTT_GROUPS.map((g) => (
              <option key={g.name} value={g.name}>
                {g.name}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className={labelClass} htmlFor="tttStartYear">
            Year of TTT
          </label>
          <input
            id="tttStartYear"
            name="tttStartYear"
            type="number"
            required
            readOnly
            value={tttStartYear}
            className={`${inputClass} bg-wood-100 text-wood-600`}
          />
        </div>
      </div>

      <div>
        <label className={labelClass} htmlFor="lifePurpose">
          Your Life Purpose
        </label>
        <textarea
          id="lifePurpose"
          name="lifePurpose"
          required
          rows={3}
          defaultValue={defaults?.lifePurpose}
          className={inputClass}
        />
      </div>

      <div>
        <span className={labelClass}>Your GD</span>
        <p className="mb-2 text-xs text-wood-500">
          {GD_SLOTS} spaces available — please fill in at least {MIN_GD_ENTRIES}.
        </p>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {Array.from({ length: GD_SLOTS }).map((_, i) => (
            <input
              key={i}
              name="gd"
              placeholder={`GD ${i + 1}`}
              defaultValue={gd[i]}
              className={inputClass}
            />
          ))}
        </div>
      </div>

      <div>
        <span className={labelClass}>Meaningful Work Portfolio</span>
        <p className="mb-2 text-xs text-wood-500">
          {WORK_PORTFOLIO_SLOTS} spaces available — please fill in at least{" "}
          {MIN_WORK_PORTFOLIO_ENTRIES}.
        </p>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {Array.from({ length: WORK_PORTFOLIO_SLOTS }).map((_, i) => (
            <input
              key={i}
              name="workPortfolio"
              placeholder={`Meaningful Work Portfolio ${i + 1}`}
              defaultValue={workPortfolio[i]}
              className={inputClass}
            />
          ))}
        </div>
      </div>

      <div>
        <label className="flex items-center gap-2 text-sm text-wood-700">
          <input
            type="checkbox"
            name="profilePublic"
            defaultChecked={defaults?.profilePublic}
            className="rounded border-wood-300"
          />
          Make my profile public
        </label>
        <p className="mt-1 text-xs text-wood-500">
          If yes, non-members (visitors who aren&apos;t logged in) can also see your profile.
        </p>
      </div>

      <div>
        <label className={labelClass} htmlFor="contactEmail">
          Contact Email
        </label>
        <input
          id="contactEmail"
          name="contactEmail"
          type="email"
          required
          defaultValue={defaults?.contactEmail}
          className={inputClass}
        />
        <label className="mt-2 flex items-center gap-2 text-sm text-wood-700">
          <input
            type="checkbox"
            name="contactEmailPublic"
            defaultChecked={defaults?.contactEmailPublic}
            className="rounded border-wood-300"
          />
          Show my contact email publicly on my profile
        </label>
      </div>

      <div>
        <label className={labelClass} htmlFor="fbId">
          Social media (Optional)
        </label>
        <input id="fbId" name="fbId" defaultValue={defaults?.fbId ?? ""} className={inputClass} />
      </div>

      <div>
        <span className={labelClass}>Personal Website (optional)</span>
        <div className="space-y-3">
          {Array.from({ length: PERSONAL_WEBSITE_SLOTS }).map((_, i) => (
            <input
              key={i}
              name="personalWebsite"
              placeholder={`Personal Website ${i + 1}`}
              defaultValue={personalWebsite[i]}
              className={inputClass}
            />
          ))}
        </div>
      </div>

      <div>
        <label className={labelClass} htmlFor="aboutYourself">
          Tell us about yourself
        </label>
        <textarea
          id="aboutYourself"
          name="aboutYourself"
          rows={4}
          defaultValue={defaults?.aboutYourself ?? ""}
          className={inputClass}
        />
      </div>
    </div>
  );
}
