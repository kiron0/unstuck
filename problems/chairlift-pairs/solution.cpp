#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n, w;
    cin >> n >> w;
    vector<int> people(n);
    for (int &weight : people) cin >> weight;
    sort(people.begin(), people.end());

    long long pairs = 0;
    int light = 0, heavy = n - 1;
    while (light < heavy) {
        if (people[light] + people[heavy] > w) {
            heavy--;
        } else {
            pairs += heavy - light;
            light++;
        }
    }

    cout << pairs << '\n';
}
