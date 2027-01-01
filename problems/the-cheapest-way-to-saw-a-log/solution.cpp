#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int length, n;
    cin >> length >> n;
    vector<long long> parts;
    int before = 0;
    for (int i = 0; i <= n; i++) {
        int mark = length;
        if (i < n) cin >> mark;
        parts.push_back(mark - before);
        before = mark;
    }

    const long long wall = LLONG_MAX / 4;
    vector<long long> row{wall};
    long long total = 0;
    function<void(size_t)> join = [&](size_t k) {
        long long sum = row[k - 1] + row[k];
        total += sum;
        row.erase(row.begin() + static_cast<long>(k));
        row.erase(row.begin() + static_cast<long>(k) - 1);
        size_t place = k - 1;
        while (row[place - 1] < sum) place--;
        row.insert(row.begin() + static_cast<long>(place), sum);
        size_t behind = row.size() - place;
        while (place >= 2 && row[place - 2] <= sum && row[place - 2] < wall) {
            join(place - 1);
            place = row.size() - behind;
        }
    };

    for (long long part : parts) {
        row.push_back(part);
        while (row.size() >= 4 && row[row.size() - 3] <= row.back()) join(row.size() - 2);
    }
    while (row.size() > 2) join(row.size() - 1);
    cout << total << '\n';
}
