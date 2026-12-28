#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n;
    cin >> n;

    vector<int> roofs;
    long long links = 0;
    while (n--) {
        int height;
        cin >> height;
        while (!roofs.empty() && roofs.back() < height) {
            roofs.pop_back();
            links++;
        }
        if (!roofs.empty()) links++;
        if (roofs.empty() || roofs.back() != height) roofs.push_back(height);
    }

    cout << links << '\n';
}
