#include <iostream>
#include <vector>
using namespace std;

int n, m, limit_now;
vector<vector<bool>> can_come, works;
vector<int> load;
vector<bool> asked_helper, asked_day;

bool fill_place(int day) {
    asked_day[day] = true;
    for (int helper = 0; helper < m; helper++) {
        if (!can_come[helper][day] || works[helper][day] || asked_helper[helper]) continue;
        asked_helper[helper] = true;
        if (load[helper] < limit_now) {
            load[helper]++;
            works[helper][day] = true;
            return true;
        }
        for (int other = 0; other < n; other++) {
            if (works[helper][other] && !asked_day[other] && fill_place(other)) {
                works[helper][other] = false;
                works[helper][day] = true;
                return true;
            }
        }
    }
    return false;
}

int main() {
    cin >> n >> m;
    vector<int> needs(n);
    int places = 0;
    for (int& need : needs) {
        cin >> need;
        places += need;
    }
    can_come.assign(m, vector<bool>(n));
    works = can_come;
    load.assign(m, 0);
    for (int helper = 0; helper < m; helper++) {
        int count, day;
        cin >> count;
        while (count--) {
            cin >> day;
            can_come[helper][day - 1] = true;
        }
    }
    for (limit_now = 1; limit_now <= n; limit_now++) {
        bool found = true;
        while (found) {
            found = false;
            asked_helper.assign(m, false);
            asked_day.assign(n, false);
            for (int day = 0; day < n && !found; day++) {
                if (needs[day] > 0 && !asked_day[day] && fill_place(day)) {
                    needs[day]--;
                    places--;
                    found = true;
                }
            }
        }
        if (places == 0) {
            cout << limit_now << "\n";
            return 0;
        }
    }
    cout << -1 << "\n";
}
