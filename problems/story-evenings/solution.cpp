#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n, k;
    cin >> n >> k;
    vector<long long> chapters(n);
    for (auto& chapter : chapters) cin >> chapter;

    auto evenings = [&](long long limit) {
        int result = 1;
        long long pages = 0;
        for (long long chapter : chapters) {
            if (pages + chapter > limit) {
                result++;
                pages = 0;
            }
            pages += chapter;
        }
        return result;
    };

    long long low = *max_element(chapters.begin(), chapters.end());
    long long high = accumulate(chapters.begin(), chapters.end(), 0LL);
    while (low < high) {
        long long middle = (low + high) / 2;
        if (evenings(middle) <= k) high = middle;
        else low = middle + 1;
    }
    cout << low << ' ' << evenings(low) << '\n';
}
