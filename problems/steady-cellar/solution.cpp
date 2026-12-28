#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n, d;
    cin >> n >> d;
    vector<int> hours(n);
    for (int &hour : hours) cin >> hour;

    deque<int> warm, cold;
    int start = 0, longest = 0, from = 0;
    for (int i = 0; i < n; i++) {
        while (!warm.empty() && hours[warm.back()] <= hours[i]) warm.pop_back();
        while (!cold.empty() && hours[cold.back()] >= hours[i]) cold.pop_back();
        warm.push_back(i);
        cold.push_back(i);

        while (hours[warm.front()] - hours[cold.front()] > d) {
            start++;
            if (warm.front() < start) warm.pop_front();
            if (cold.front() < start) cold.pop_front();
        }
        if (i - start + 1 > longest) {
            longest = i - start + 1;
            from = start;
        }
    }

    cout << longest << ' ' << from + 1 << '\n';
}
