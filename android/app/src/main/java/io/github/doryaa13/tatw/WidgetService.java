package io.github.doryaa13.tatw;

import android.content.Context;
import android.content.Intent;
import android.widget.RemoteViews;
import android.widget.RemoteViewsService;

import org.json.JSONArray;
import org.json.JSONException;
import org.json.JSONObject;

import java.time.Instant;
import java.time.ZoneId;
import java.util.ArrayList;
import java.util.List;

/** Supplies the widget's list rows from the cities the calculator saved. */
public class WidgetService extends RemoteViewsService {

    private static final String PREFS = "widget";
    private static final String KEY_CITIES = "cities";
    private static final String DEFAULT_CITIES =
            "[{\"id\":\"il\",\"flag\":\"🇮🇱\",\"name\":\"ישראל\",\"tz\":\"Asia/Jerusalem\"}]";

    static void saveCities(Context ctx, String json) {
        ctx.getSharedPreferences(PREFS, MODE_PRIVATE).edit().putString(KEY_CITIES, json).apply();
    }

    static final class City {
        final String flag, name, tz;
        City(String flag, String name, String tz) { this.flag = flag; this.name = name; this.tz = tz; }
    }

    static List<City> loadCities(Context ctx) {
        String json = ctx.getSharedPreferences(PREFS, MODE_PRIVATE).getString(KEY_CITIES, DEFAULT_CITIES);
        List<City> list = new ArrayList<>();
        try {
            JSONArray arr = new JSONArray(json);
            for (int i = 0; i < arr.length(); i++) {
                JSONObject o = arr.getJSONObject(i);
                String tz = o.getString("tz");
                ZoneId.of(tz); // skip anything Android doesn't know
                list.add(new City(o.optString("flag"), o.optString("name"), tz));
            }
        } catch (JSONException | RuntimeException ignored) { }
        return list;
    }

    /** Same format as the calculator: "+7h", "−2h 30m", "אותה שעה" (relative to the phone's time). */
    static String offsetLabel(String tz) {
        Instant now = Instant.now();
        int diff = (ZoneId.of(tz).getRules().getOffset(now).getTotalSeconds()
                - ZoneId.systemDefault().getRules().getOffset(now).getTotalSeconds()) / 60;
        if (diff == 0) return "אותה שעה";
        String sign = diff > 0 ? "+" : "−";
        int abs = Math.abs(diff), h = abs / 60, m = abs % 60;
        return m == 0 ? sign + h + "h" : sign + h + "h " + m + "m";
    }

    @Override
    public RemoteViewsFactory onGetViewFactory(Intent intent) {
        return new Factory(getApplicationContext());
    }

    private static class Factory implements RemoteViewsFactory {
        private final Context ctx;
        private List<City> cities = new ArrayList<>();

        Factory(Context ctx) { this.ctx = ctx; }

        @Override public void onCreate() { cities = loadCities(ctx); }
        @Override public void onDataSetChanged() { cities = loadCities(ctx); }
        @Override public void onDestroy() { }
        @Override public int getCount() { return cities.size(); }
        @Override public RemoteViews getLoadingView() { return null; }
        @Override public int getViewTypeCount() { return 1; }
        @Override public long getItemId(int position) { return position; }
        @Override public boolean hasStableIds() { return false; }

        @Override
        public RemoteViews getViewAt(int position) {
            City c = cities.get(position);
            RemoteViews row = new RemoteViews(ctx.getPackageName(), R.layout.widget_row);
            row.setTextViewText(R.id.flag, c.flag);
            row.setTextViewText(R.id.name, c.name);
            row.setTextViewText(R.id.offset, offsetLabel(c.tz));
            row.setString(R.id.time, "setTimeZone", c.tz);
            row.setString(R.id.day, "setTimeZone", c.tz);
            row.setOnClickFillInIntent(R.id.row, new Intent());
            return row;
        }
    }
}
